# Write for people exploring the sky

[Français](README.md)

## Write for early secondary school

Use WCAG 2.2 Level AA as the accessibility target. Also use criterion 3.1.5 (Level AAA) for reading level. Apply this to guides, release notes, contribution forms and help inside the atlas.

Start with what the reader wants to do. Show one action per step. Name the result the reader can check. For a technical section, give an everyday explanation before the details. Keep original licence and reference texts intact and explain their purpose in project guides.

For web pages, set the language, use headings in order and describe meaningful images. Give links names that make sense on their own. Test keyboard focus, text contrast and reading on a narrow screen. Ask a beginning reader to follow a task and explain the result in their own words.

[WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Reading level](https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html)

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

## Use controlled terms in all project documentation

Apply these rules to the handbook, both READMEs, technical guides, release notes, project policies, GitHub forms and on-screen help. Use ASD-STE100 Issue 9 as a writing reference for English. Use the French technical writing kit for French.

Use one verb for one action. Use **open** for a menu and **choose** for an item in that menu. Start an instruction with a verb. If an action has a condition, give the condition first. Aim for at most 20 words in a procedure sentence and 25 in a description. Keep a command or interface label exactly as it appears on screen.

| Term in this project | Meaning |
| --- | --- |
| Target | The star or other sky object you want to see. |
| Photo | An image from the telescope. |
| Reference sky | The map behind the photos. |
| Field of view | The area of sky visible on the screen. |
| Opacity | How much of the background a photo hides. |
| WCS | The numbers that connect a point in a photo to a position in the sky. |

Example instruction: “Under **Catalogue**, choose **My observations**.” Review technical terms against the project glossary. A sentence-length check alone cannot determine compliance with the STE dictionary or all WCAG criteria.

[ASD-STE100, Issue 9](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf)

## Organize the handbook with Diátaxis

Give readers four ways in. A tutorial guides a first success. A how-to guide helps complete a task. Reference material lists controls and catalogues. An explanation shows how the atlas works. Add a direct link to troubleshooting by symptom. Check each entry in both languages before release. The project uses Diátaxis as its practical method. A full review against ISO/IEC/IEEE 26514:2022 remains open.

[Diátaxis guide](https://diataxis.fr/start-here/)

## Structure handbook topics with OASIS DITA 1.3

Apply the DITA 1.3 content model whenever you add or revise a handbook topic in French and English. Diátaxis organizes the reading paths. DITA guides the structure of each topic.

| DITA topic type | Project instruction | Atlas example |
| --- | --- | --- |
| Task | Give the goal, any useful prerequisites, the steps in order and the result to check. | Show your first Seestar photo |
| Concept | Explain one idea and how it relates to an observation. | How WCS places a photo |
| Reference | Organize facts for quick lookup. | Catalogue prefixes and object types |
| Troubleshooting | Give the symptom, a possible cause, a remedy and a way to check the result. | My photo is missing in Cardboard |
| Glossary entry (glossentry) | Give the term and define it in everyday words. | Field of view |

During review, check the topic type, title and position in both tables of contents. The current handbook is published in HTML. A claim of XML conformance requires validating the DITA sources against the applicable 1.3 grammar.

[OASIS DITA 1.3 — Technical content](https://docs.oasis-open.org/dita/dita/v1.3/os/part2-tech-content/archSpec/technicalContent/dita-technicalContent-InformationTypes.html)

The [English handbook sources](../manual/en/atlas.ditamap) use DITA topics. Also update the [French map](../manual/fr/atlas.ditamap) and its topics. From the project root, run `python scripts/build_handbook.py` to publish both HTML pages. With DITA-OT installed, validate the XML files in PowerShell with `./scripts/validate_handbook.ps1 -DtdDirectory "PATH/DITA-OT/plugins/org.oasis-open.dita.v1_3/dtd/technicalContent/dtd"`. Use the path to your installation.

## Maintain the project README

The documentation agent uses scaled presentation in both root README files. Within 30 seconds, a visitor should be able to say what the project does, who it serves and how to try it. Keep detailed procedures in the handbook.

1. Open with the project name and a concrete mission in one or two sentences. State the scope and its relevant exclusions.
2. Say in the header that the software is free and open source. Name the exact licence and link to its full text.
3. Show the result near the top. For the atlas, use a screenshot in the reader’s language with alternative text and link to the demo. For a command-line tool, show representative output.
4. List available features. Mark each future addition “planned” or “in progress.” State hardware and software requirements, minimum versions and disk space when known.
5. Give one simple way to obtain and run the software. Include a minimal command the reader can reuse, its working directory and the expected result. Link to an installation guide for other setups.
6. State the version, development stage, announced release cadence and known limitations. Check these facts in the repository. Identify any pending tests or lack of a fixed schedule.
7. Link to the project site, issue tracker, contribution guide, code of conduct and changelog. Include other communication channels when available.

At each revision, compare both languages, the interface labels and the screenshot. Check commands, links, demo counts and the distinction between shipped features and roadmap work.
