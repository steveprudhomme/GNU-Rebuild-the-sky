# Explore your sky

[Français](utilisation.md)

New to the atlas? Try the handbook first. Come back here to import your own photos, connect a headset by USB or learn how the atlas places images. [Read the handbook for beginners](https://steveprudhomme.github.io/GNU-Rebuild-the-sky/manual/en.html)

## Import observations

1. Install Python 3.11 or later on the PC.
2. Double-click **Lancer.cmd**. It installs missing dependencies and scans `E:\MyWorks`.
3. When the atlas opens at http://localhost:8765, choose a target under **My observations**. Keep the server window open.
4. After adding photos, run the launcher again and refresh the page.

For a different drive and English console messages, run `Lancer.cmd --source "F:\MyWorks" --lang en`.

Select **English** or **Français** in the header. This reloads the atlas and saves the language for this browser.

## Move and compare images

Choose a target to see its images. Drag the sky to turn. Use the wheel or the + and − buttons to zoom. The arrow keys turn the sky when the canvas has keyboard focus. **Centre on target** returns to your selection.

For multiple exposures, choose a date and duration to bring one forward. You can also click or tap an image without moving the view. Click again in the same area to cycle through the images. In VR, point the controller and select. **S50 photo opacity** controls every exposure from 0% (hidden) to 100% (opaque).

**Horizon** shows the zero-altitude line for Laval (45.57° N, 73.68° W) at the computer’s current time. The calculation omits atmospheric refraction and precession to the date of observation. You can explore below the horizon. For black sky outside your images, open **Layers**, turn the reference brightness down to zero and disable online DSS2 imagery.

## Find Polaris and use the sky grid

When a Polaris exposure is available, the atlas opens on the star. **Find Polaris** shows the S50 exposure with a gold circle at the Hipparcos position (HIP 11767). The meridians meet at the J2000 celestial pole. You can see the offset from Polaris.

Use **Meridians** and **Parallels** in **Layers** to display either grid on screen or in VR. Meridians mark one-hour intervals of right ascension. Parallels mark ten-degree intervals of declination.

## Browse the Messier catalogue

Under **Catalogue**, check Messier, NGC, Caldwell, IC, LDN or Sh2. You can select several lists. Search by number or name. Select an object to centre it. Clear its checkbox to hide a catalogue. **My observations** adds your own photos to the list.

## Use a Meta Quest

For the public atlas, open its address in Meta Quest Browser. Choose a target. Choose the Meta Quest headset icon.

To use the photos on your PC, connect the headset by USB.

1. Start the atlas on your PC.
2. Install Android SDK Platform-Tools on your PC.
3. If the PC cannot find `adb.exe`, add its folder to PATH.
4. Enable developer mode on the headset.
5. Connect a USB data cable.
6. Allow debugging when the headset asks.
7. On the PC, run **Connecter-Quest.cmd**.
8. In Meta Quest Browser, open http://localhost:8765.
9. Choose a target.
10. Choose the Meta Quest headset icon.

The connection script forwards port 8765 with `adb reverse tcp:8765 tcp:8765`. Your forward direction follows the selected azimuth (direction along the horizon). Look up or down to the altitude shown on the page. The sky keeps its angular scale. To choose a different target, exit the immersive view through the headset menu.

[Meta USB connection guide](https://developers.meta.com/vr/documentation/web/browser-remote-debugging/)

## How the atlas places images

The scanner pairs each final JPEG with the FITS file of the same name. It skips sub-exposures, thumbnails, exported galleries and videos. It reads the OBJECT field and the stacked file name. The bundled catalogue uses Messier, NGC, IC, Caldwell and stellar lists from MyWorks. It also recognises LDN, Sh2, HD, HIP and SAO identifiers. Stars, multiple-star systems and asterisms qualify. The filter uses the declared target and excludes unknown targets and Solar System objects.

A World Coordinate System (WCS) solution maps image pixels to sky coordinates. The atlas reads it from the FITS header, a matching `.wcs` file or the local gallery under `site/data/solved`. Astropy projects each exposure onto a six-by-six grid of cells. This preserves orientation, scale and SIP distortion. The JPEG-to-FITS row order follows the mapping measured for this Seestar collection. The importer renders final FITS images that have no JPEG. The import report lists exposures without a solution. Image processing takes place locally. The index and textures go into `web/atlas`.

The `solutions` folder includes a calibration for one NGC 6888 JPEG, identified by its SHA-256 hash. It uses stars from another solved image in the same session. Across 185 independent check stars, the median offset was 0.51 pixel. The 95th percentile was at most 0.94 pixel. These figures measure relative alignment between the two exposures.

## Reference sky and progressive loading

The blue-grey background covers both hemispheres. Turquoise outlines identify S50 photos. The brightness slider controls the reference background.

The atlas first displays a preview of Axel Mellinger’s panorama (University of Potsdam), distributed with Stellarium. It then loads the visible parts at the original resolution of 2048 × 1024 pixels. The bundled Hipparcos–Gaia catalogue contains 586,525 entries in 728 small files, grouped by direction and magnitude. The browser draws stars at screen resolution. Zoom in to load fainter stars. The browser releases unused star tiles after 15 seconds. These data work offline after installation.

[Panorama credits, section 4.4](https://github.com/Stellarium/stellarium/blob/master/CREDITS.md) · [Stellarium star catalogue format](https://github.com/Stellarium/stellarium/blob/master/guide/app_star_catalogue.tex)

In **Layers**, enable **Online high-resolution DSS2 images** to show Digitized Sky Survey plates. At a field of 40° or less, the browser requests visible 512 × 512 pixel equatorial HiPS tiles from the ESA mirror. Zoom and viewport height determine the detail level. Up to three plate downloads run at once. Tiles appear beneath the S50 images as they arrive. The finest resolution is approximately 0.8 arcsecond per pixel. The mirror receives requests for the sky areas you visit. The local sky stays visible while tiles load or when the mirror is unavailable.

[DSS2 properties and credits](https://cdn.skies.esac.esa.int/DSSColor/properties) · [IVOA HiPS standard](https://www.ivoa.net/documents/HiPS/20170519/REC-HIPS-1.0-20170519.pdf)

On a phone or tablet, spread two fingers to zoom in. Pinch to zoom out. In **? (Help)**, **Manual** opens the activities and **Import report** shows the results. For Google Cardboard, open the HTTPS demo on a phone in landscape mode. Tap **Google Cardboard**, select **Track motion**, allow motion access and place the phone in the viewer. Tap **Exit Cardboard** to return.

On a computer, select a photo. To see its markers, select the ruler on the photo. Then select the Cardboard icon. Each eye shows the chosen field and its markers. Hold the left mouse button and drag to move the sky. Use the wheel to zoom. Press Escape to exit Cardboard. On a phone, drag with one finger if motion tracking is unavailable.

On iPhone, open Cardboard with a photo selected. The photo stays in view while you turn your phone. When the phone is in position, tap **Track motion** to look around with your head. Tap **Centre on target** to find the photo again.
