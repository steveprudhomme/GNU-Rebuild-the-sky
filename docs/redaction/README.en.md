# Write for people exploring the sky

[Français](README.md)

Use these rules for the interface, guides, error messages and release notes.

1. Start with the reader’s task and expected result. Number procedural steps. Give one action per step.
2. Use concrete verbs and active voice. Put conditions before actions. Use one term for each control. Aim for 20 words per instruction and 25 per explanatory sentence.
3. Define technical terms on first use. For example, the World Coordinate System (WCS) maps image pixels to positions in the sky.
4. If a passage requires advanced reading, offer a simpler explanation or a diagram with a text equivalent. Use descriptive headings, link text and accessible control labels.
5. Update both languages in the same change. Match the labels on screen. Test both versions with the same example, units and limitations.

| Source | How to use it |
| --- | --- |
| WCAG 2.2 and the explanation of criterion 3.1.5 (Level AAA) | Help readers understand complex passages and provide supplementary material. |
| CAN-ASC-3.1:2025, plain language | Help readers find, understand and use information. |
| Québec curricula, learning progressions and assessment frameworks | Adapt vocabulary and explanations to the intended readers. Check which edition applies. |
| Simple French | Check sentence length, verbs and consistent technical terminology in French. |

All 14 source files for this edition were recovered from a previously downloaded local copy. [SHA256SUMS](SHA256SUMS) lists their fingerprints. The [inventory](inventaire.csv) gives publisher URLs. Each publication retains its original language and distribution terms. Local publication copies are excluded from Git.

After cloning, run `powershell -File docs/redaction/Telecharger_ressources.ps1` from the project root. If a download fails, open its shortcut. See the [kit guide](LISEZ-MOI.en.md) for the formats and sources outside the kit.

## Review a translation

1. Follow the procedure from a fresh copy. Compare the control names, paths, units and expected results in both guides.
2. For an image, describe the information a reader needs to complete the step. Give each link a meaningful name.
3. Run `python scripts/check.py` from the project root. It checks local links, language pairs, release numbers and the reference inventory offline.
4. Record any step that requires a physical headset in the pull request and state whether you tested it.
