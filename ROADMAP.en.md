# Roadmap

[Français](ROADMAP.md)

This page shows what the team wants to improve. Each row describes one goal and a way to check it.

| Time frame | Goal | Verification |
| --- | --- | --- |
| Next iteration | Validate WebXR on a physical headset | Enter and exit VR, select overlapping exposures and check horizon orientation |
| Tested | Support more Seestar file variants | Synthetic fixtures covering rotations, distortions and external WCS solutions |
| Catalogues included | Add NGC and Caldwell alongside Messier | [Sources and load times](docs/donnees-tierces.en.md) |

Simulated tests cover zoom and motion tracking. Tests in a physical Cardboard viewer and a Meta Quest headset are pending.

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
