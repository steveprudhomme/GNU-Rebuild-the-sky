# Contribute

[Français](CONTRIBUTING.md)

You can help by pointing out a confusing step in the handbook. An issue is a message about a problem or idea. A commit saves a set of changes. A pull request asks the team to review those changes.

Start by reproducing a bug, clarifying an installation step or adding a test with a synthetic FITS file. Look for `good first issue`. Discuss changes to the index format, projection or public interface in an issue first.

## Make a first contribution

1. Pick a [first issue](https://github.com/steveprudhomme/GNU-Rebuild-the-sky/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22) or report a reproducible problem.
2. Create a copy of the repository on GitHub (a fork). Download your copy with Git.
3. Create a branch from main with `git switch -c clarify-import`.
4. Run the checks below. Open a pull request against main and link the issue.

Use short commits for independent changes. Link the issue or pull request in both changelogs when describing a user-facing change.

## Set up and test

Install Python 3.11 or later and Node.js 20 or later. From the project root, run these commands.

```sh
python -m pip install -r requirements-dev.txt
python scripts/check.py
```

The checks cover Python, JavaScript syntax, tests and version consistency. For visual changes, record the target, field of view and browser. Identify screen and headset tests separately. Update French and English together. Follow the [writing standards](docs/redaction/README.en.md).

## Submit a change

Keep each commit focused. Read the [Developer Certificate of Origin 1.1](https://developercertificate.org/) and sign your own commits with `git commit -s`. The Signed-off-by line confirms your right to submit the change. Describe results, tests and limitations in the pull request. A maintainer reviews the change before the merge. The automatic tests must pass.

## Release a version

VERSION is the source for `python atlas.py --version`. Update VERSION and both changelogs together. Run the checks and create an annotated `vX.Y.Z` tag on the tested commit. Push with `git push origin main` and `git push origin vX.Y.Z`.

The public interfaces include launchers, command-line options and the documented index structure. From 1.0.0 onward, use a major version for breaking changes, a minor version for compatible features and a patch version for compatible fixes. During 0.y.z, increase the minor version for a breaking change and document it explicitly.

[Semantic Versioning 2.0.0](https://semver.org/) · [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)

## Rebuild the handbook

Edit the topic in both languages. From the repository root, rebuild the PDF, HTML5, man pages and GNU Info manual. The writing guide lists the tools, image locations, output paths and checks. [Publish the handbook](docs/redaction/README.en.md#publish-the-handbook)

```sh
python scripts/build_handbook.py
```
