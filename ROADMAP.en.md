# Roadmap

[Français](ROADMAP.md)

## Review — Show the Meta Quest and Google Cardboard icons in the menu

- [x] Replace the visible **VR mode** label with the existing **Meta Quest** icon. Replace the visible **Google Cardboard** label with the existing viewer icon.
- [ ] Check that each button opens the corresponding mode with a mouse, touch or keyboard.
- [x] Give each button an accessible name in the interface language. In English, the screen reader announces **Enter Meta Quest mode** or **Enter Google Cardboard mode**.
- [x] Update the steps and screenshots in both handbooks so readers can recognize each icon.

## Review — Review the handbook content against ISO/IEC/IEEE 26514:2022

The French and English user handbooks must meet the applicable content requirements of **ISO/IEC/IEEE 26514:2022**. [Official standard overview](https://www.iso.org/standard/77451.html)

- [ ] Identify the content requirements in the text of the standard. For each one, list the relevant section in each handbook or explain why the requirement does not apply to the atlas.
- [x] Add missing content. Check the needs of atlas users, from opening the atlas for the first time to finding out why an imported photo is missing.
- [x] Review both handbooks with the same checklist. Record the results and correct any gaps before closing this milestone.

Practical Diátaxis review in both languages. Sections checked — [tutorial](web/manual/en.html#first-photo), [illustrated guide](web/manual/en.html#cardboard), [reference](web/manual/en.html#catalogues), [explanation](web/manual/en.html#placement), [troubleshooting](web/manual/en.html#help). Formal verification requires the full standard.


## Delivered — Illustrate the Google Cardboard instructions in the handbook

- [x] At the “Choose **Google Cardboard**” step, add a screenshot of the atlas on a phone in landscape mode. Show the button that opens this mode.
- [x] Before the reader puts the phone in the viewer, show the two sky views, one for each eye. Use the caption to point out **Exit Cardboard**, which returns the reader to the map.
- [x] Use screenshots in the reader’s language for each handbook. Give each image a short caption and alternative text. Check that the buttons are readable on a phone screen.

## Delivered — Group catalogue checkboxes in a drop-down list

The **Catalogue** button opens and closes the list. The list contains one checkbox for **My observations** and one for each catalogue.

- [x] Check **Messier**, then **NGC**, without reopening the list. Objects from both catalogues appear.
- [x] Close the list and open it again. Both boxes stay checked. Clear **NGC** and check that **Messier** stays active.
- [x] Use Enter to open the list, Tab to reach a checkbox and Space to check it. Escape closes the list and returns focus to the **Catalogue** button.

## Delivered — Add IC, LDN and Sharpless to the Catalogue menu

| Prefix | Catalogue name | Objects listed |
| --- | --- | --- |
| **IC** | *Index Catalogue*, by John Dreyer | A supplement to the *New General Catalogue* (NGC). It lists galaxies, star clusters and nebulae, among other deep-sky objects. [IC reference (PDF)](https://gzhls.at/blob/ldb/8/a/b/3/af1a9c63b2e574f678d8cc6609601d2624fc.pdf) |
| **LDN** | *Lynds’ Catalogue of Dark Nebulae*, by Beverly T. Lynds (1962) | Dark nebulae. These dust clouds block some of the light from stars and nebulae behind them. [NASA catalogue entry for LDN](https://heasarc.gsfc.nasa.gov/W3Browse/nebula-catalog/ldn.html) |
| **Sh2** or **Sh 2** | Stewart Sharpless’s second catalogue (1959) | H II regions. In these nebulae, hot stars ionize hydrogen and the gas emits light. In **Sh2-155**, **2** identifies the second catalogue and **155** is the object number. |

- [x] In **Catalogue**, provide one checkbox per catalogue. Checking all three shows all three catalogues together.
- [x] Search for **IC 4617**, then **LDN 1235**. Choose each result to centre the map on the object.
- [x] Search for **Sh2-155**, then **Sh 2-155**. Both searches lead to the same object.

## Review — Enrich astrometric annotations on each Seestar photo

The **Astrometry** button shows a ruler inside a circle in the lower-left corner of the photo. Use it to show or hide known objects in the field. The annotations should answer two questions. **What is this object? Where is it in my photo?**

### Object positions and label selection

- Use the photo’s **World Coordinate System (WCS)** solution to find the field and map sky coordinates to image positions. If the photo lacks calibration, show **“Astrometric solution required”**.
- Select labels separately from the stars used to identify the field. A calibration star can remain unlabelled. Query the **Henry Draper (HD) catalogue** for stars and the **Messier, NGC and IC catalogues** for deep-sky objects.
- In crowded fields, keep the photo target’s label first. When two star labels overlap, give priority to the brighter star if catalogue magnitudes are available. Show more names as zooming in creates space.
- Let the user select a marker to see the object’s **name, other designations, type, coordinates and source catalogue**. Explain that the marker shows a catalogue position even if the object is too faint to see in the photo.

### Markers on the photo

| Element | Expected behaviour |
| --- | --- |
| **Identified star** | Centre a small green ring on the star and place its identifier nearby. Keep the ring visible at different zoom levels. Its diameter helps the reader locate the star. |
| **Cluster, galaxy or nebula** | Draw a circle at the catalogued angular size. Draw an ellipse if both axes and the position angle are known. Use a position marker if the dimensions are missing. |
| **Object with several names** | Use one label per object, such as **M13 · NGC 6205 · Hercules Cluster**. If a separate star projects onto the same position, keep its marker and offset its text. |
| **Constellation lines** | Provide a separate control. Draw segments from a documented source. The origin of the green diagonal in the M13 reference photo still needs confirmation. |
| **Zoom, rotation and pan** | Keep each marker on the same point in the photo, including during two-finger zoom. Scale extended-object outlines with the photo and keep labels readable. |

### Acceptance criteria for the M13 reference photo

- [x] **M13 / NGC 6205** has one outline around the cluster. Its name remains readable beside the star marker near the centre.
- [x] **NGC 6207** and **IC 4617** appear at their respective positions. The outline of NGC 6207 is larger than that of IC 4617, in proportion to their catalogued sizes.
- [ ] The four reference stars can be identified. **HD 151023** is at the upper right, **HD 151086** at the left, **HD 150998** at centre left and **HD 150679** at the bottom of the photo.
- [x] After zooming or rotating, each ring stays centred on its star. The outlines of M13 and both galaxies follow the same transformation as the photo.
- [x] Turning **Astrometry** off hides the annotations for the selected photo. Turning it on again restores them at the same positions.

This page shows what the team wants to improve. Each row describes one goal and a way to check it.

| Time frame | Goal | Verification |
| --- | --- | --- |
| Next iteration | Validate WebXR on a physical headset | Enter and exit VR, select overlapping exposures and check horizon orientation |
| Tested | Support more Seestar file variants | Synthetic fixtures covering rotations, distortions and external WCS solutions |
| Catalogues included | Add NGC and Caldwell alongside Messier | [Sources and load times](docs/donnees-tierces.en.md) |

Simulated tests cover zoom and motion tracking. Tests in a physical Cardboard viewer and a Meta Quest headset are pending.

Checked on two Seestar photos (0.5.1). The exposure of NGC 6207 on 11 May 2024 also includes IC 4617 and HD 151023. The two galaxy outlines were compared in the atlas. The shared IC 4617 marker has the same coordinates in both layers after zoom and rotation. Hiding the markers on one photo preserves the other layer. The two fields together contain all four stars. Their layout in a single reference photo still needs verification.

Version 0.5.0 — Interactive markers use each calibrated photo field. NGC 6207 and HD 151023 lie outside all three demo photos of M 13. Verifying these two markers on a photo requires a calibrated exposure that includes them. An automated test also uses a wider field around M 13. It finds all four HD stars and checks that NGC 6207 is larger than IC 4617.


## Implemented in 0.4.0

| Feature | How to check it |
| --- | --- |
| Two-finger zoom | On a phone and a tablet, spread two fingers to zoom in on an object. Pinch to zoom out. Lift one finger and keep moving the sky with the other. |
| Import report | Open the **?** (Help) menu and select **Import report**. Check that the report shows the results of the last import. |
| Manual button | Open **?**. The **Manual** link has the same shape as the other menu buttons. Tap it, or select it with the keyboard and press Enter, to open the manual. |
| Virtual reality with Google Cardboard | On a compatible phone, select **Google Cardboard**. Put the phone in the viewer. Check that each eye sees its own view of the sky and that the view follows your head as you turn. Exit this mode to return to the sky map. |

## Implemented in 0.3.0

| Feature | What to check |
| --- | --- |
| Exposure time | Below the object name and date, show the total exposure time for the photo and the length of one exposure. For 270 exposures of 10 seconds, show “45 min total · 10 s per exposure”. If a value is missing, say so. |
| NGC and Caldwell catalogues | Find and centre an object by its identifier in each catalogue. |
| Multiple catalogues | In **Catalogue**, give Messier, NGC and Caldwell separate checkboxes. Select NGC and Caldwell to show both. Clear NGC and check that Caldwell stays visible. |
| Degree labels on the sky grid | Each meridian shows its right ascension in degrees (0°, 15°, 30°…). Each parallel shows its declination (−10°, 0°, +10°…). The labels appear and disappear with their lines. |
| Controls in **Layers** | Group **Meridians**, **Parallels**, **Horizon** and **S50 photo opacity** in this menu. Remove the first three buttons from the top bar. Move the opacity slider from the photo list. |
| Help and credits | A **?** button with the accessible name **Help** opens **Handbook**, **Licences** and **About**. **Licences** explains the software licence and the terms for photos and maps. **About** gives the author’s name (Steve Prud’Homme), version and year. |
| Astrometry for each image | Give each photo an **Astrometry** button with a ruler inside a circle. Turn it on to show markers and object names at their positions on that photo, as on Astrometry.net. Turn it off to hide that photo’s annotations. |

Milestones follow verified features. The current scope covers deep-sky and stellar observations photographed with the Seestar S50.
