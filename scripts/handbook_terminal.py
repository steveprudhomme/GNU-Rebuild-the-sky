"""Publish terminal editions from the same DITA topics used for the PDF and HTML."""

from pathlib import Path
import re
import subprocess


def texi(text):
    return (text or "").replace("@", "@@").replace("{", "@{").replace("}", "@}")


def roff(text):
    text = (text or "").replace("\\", r"\e").replace("-", r"\-")
    return re.sub(r"(?m)^([.'])", r"\\&\1", text)


def literal(node):
    return "".join(node.itertext()).strip()


def render(node, kind, lang, references):
    tag = node.tag
    info = kind == "info"
    esc = texi if info else roff
    if tag == "image":
        return esc(node.findtext("alt", "").strip())
    if tag == "xref":
        href = node.attrib["href"]
        label = literal(node)
        if node.get("scope") == "external":
            return f"{esc(label)} ({esc(href)})"
        target = references[href.partition("#")[0]]
        target_id, title = target
        if info:
            return (
                "@ref{"
                + target_id
                + ",,"
                + texi(label or title).replace(",", "@comma{}")
                + "}"
            )
        return roff(label or title)
    if tag == "codeblock":
        code = esc(literal(node))
        return (
            f"\n@example\n{code}\n@end example\n" if info else f"\n.nf\n{code}\n.fi\n"
        )
    if tag == "section":
        title = node.findtext("title")
        heading = ""
        if title:
            heading = (
                f"\n@subheading {texi(title)}\n"
                if info
                else f'\n.SH "{roff(title.upper())}"\n'
            )
        return heading + "".join(
            render(c, kind, lang, references) for c in node if c.tag != "title"
        )
    if tag in {
        "p",
        "cmd",
        "shortdesc",
        "dt",
        "dd",
        "title",
        "glossterm",
        "codeph",
        "uicontrol",
    }:
        # Preserve spaces between inline controls and the surrounding sentence.
        inner = esc(node.text or "") + "".join(
            render(child, kind, lang, references) + esc(child.tail or "")
            for child in node
        )
    else:
        # DITA indentation is not content. In roff a request must start in column one.
        inner = (
            esc(node.text.strip()) if node.text and node.text.strip() else ""
        ) + "".join(render(child, kind, lang, references) for child in node)
    inner = inner.strip()
    if tag in {"title", "glossterm"}:
        return inner + "\n"
    if tag in {"uicontrol", "codeph"}:
        if info:
            return ("@strong{" if tag == "uicontrol" else "@code{") + inner + "}"
        return inner
    if tag in {"steps", "steps-unordered", "dl"} and info:
        env = {"steps": "enumerate", "steps-unordered": "itemize", "dl": "table"}[tag]
        arg = {"dl": " @asis", "steps": "", "steps-unordered": " @bullet"}[tag]
        return f"\n@{env}{arg}\n{inner}\n@end {env}\n"
    if tag in {"step", "dt"}:
        return ("\n@item " if info else "\n.TP\n") + inner + "\n"
    if tag == "dd":
        # .TP already starts the description. A .PP would undo the hanging indent.
        return inner + "\n"
    labels = {
        "prereq": ("Avant de commencer", "Before you start"),
        "result": ("Résultat à vérifier", "Check your result"),
        "cause": ("Cause possible", "Possible cause"),
        "remedy": ("À essayer", "What to try"),
    }
    if tag in labels:
        label = labels[tag][lang == "en"]
        return "\n" + label + "\n\n" + inner + "\n"
    if tag in {"p", "shortdesc", "fig"}:
        return ("\n\n" if info else "\n.PP\n") + inner + "\n"
    return inner + "\n"


def body(topic, kind, lang, refs):
    return "".join(
        render(child, kind, lang, refs)
        for child in topic
        if child.tag not in {"title", "glossterm"}
    )


def menu(items):
    # Use stable ASCII node IDs and localised, human-readable menu labels.
    return (
        "@menu\n"
        + "".join(
            f"* {texi(label).replace(':', ' —')}: {key}.\n" for key, label in items
        )
        + "@end menu\n"
    )


def write_info(book, lang, dest, makeinfo):
    dest.mkdir(parents=True, exist_ok=True)
    title, groups, refs = book
    group_nodes = [(f"group-{i}", label) for i, (label, _) in enumerate(groups, 1)]
    chunks = [
        "\\input texinfo\n@setfilename atlas.info\n@documentencoding UTF-8\n"
        f"@documentlanguage {lang}\n@settitle {texi(title)}\n@node Top\n@top {texi(title)}\n",
        menu(group_nodes),
    ]
    for (key, label), (_, topics) in zip(group_nodes, groups):
        chunks += [
            f"@node {key}\n@chapter {texi(label)}\n",
            menu([(topic.get("id"), heading) for heading, topic in topics]),
        ]
        for heading, topic in topics:
            chunks += [
                f"@node {topic.get('id')}\n@section {texi(heading)}\n",
                body(topic, "info", lang, refs),
            ]
    tex = dest / "atlas.texi"
    tex.write_text("\n".join(chunks) + "\n@bye\n", encoding="utf8")
    if not makeinfo:
        raise FileNotFoundError("GNU Texinfo: texi2any or makeinfo not found")
    # makeinfo uses Info by default, including older versions without --info.
    options = ["--info"] if Path(makeinfo).stem.lower() == "texi2any" else []
    version = subprocess.check_output(
        [str(makeinfo), "--version"], text=True, errors="replace"
    )
    if re.search(r"\b4\.\d+", version.splitlines()[0]):
        options.append("--enable-encoding")
    subprocess.run(
        [str(makeinfo), *options, "--no-split", "-o", "atlas.info", tex.name],
        cwd=dest,
        check=True,
    )
    if (
        not (dest / "atlas.info").is_file()
        or b"Node: Top" not in (dest / "atlas.info").read_bytes()
    ):
        raise ValueError("Missing Info Top node")


def write_man(book, lang, dest, version):
    dest.mkdir(parents=True, exist_ok=True)
    _, groups, refs = book
    commands = [
        topic
        for _, topics in groups
        for _, topic in topics
        if topic.get("outputclass") == "cli"
    ]
    if not commands:
        raise ValueError("No CLI reference topics found")
    for topic in commands:
        name = topic.findtext("title")
        if name not in {"atlas.py", "Lancer.cmd", "Connecter-Quest.cmd"}:
            raise ValueError(f"Unexpected command name: {name}")
        name_label = "NOM" if lang == "fr" else "NAME"
        head = (
            f'.TH "{name}" "1" "" "GNU Rebuild The Sky {version}"\n.SH {name_label}\n'
        )
        lines = head + roff(name) + r" \- " + roff(topic.findtext("shortdesc")) + "\n"
        lines += render(topic.find("refbody"), "man", lang, refs)
        lines = "\n".join(line for line in lines.splitlines() if line.strip()) + "\n"
        (dest / f"{name}.1").write_text(lines, encoding="utf8", newline="\n")
