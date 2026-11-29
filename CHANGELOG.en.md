# Changelog

[Français](CHANGELOG.md)

Look for your version number below. The newest changes come first. Unreleased changes will appear in a future version.

## Unreleased

## 0.6.1 — 2026-11-29

On phones, Cardboard centres the photo before motion tracking starts. Centre on target brings it back. A preview shows the exposure while the full image loads.

## 0.6.0 — 2026-11-29

Cardboard keeps the photo zoom and annotations in both views. On a computer, drag to explore the sky and use the wheel to zoom.

## 0.5.1 — 2026-11-29

When two annotated photos overlap, a shared object has one marker. The front photo takes priority. Hide its annotations to show the marker on the other photo.

## 0.5.0 — 2026-11-29

Select IC, LDN and Sh2 in the catalogue menu. Use the ruler on a calibrated photo to show markers. Select a marker to read its details. The handbook includes a tutorial, illustrated guides, catalogue reference, an explanation and troubleshooting. The headset and viewer icons open Meta Quest and Cardboard.

## 0.4.0 — 2026-11-28

- Pinch to zoom on the map. Use Google Cardboard on a phone with motion tracking. Open the manual and import report from the Help menu.

## 0.3.2 — 2026-11-28

### Fixed

- The ruler stays at the same point on the photo, closer to the corner, as you rotate the sky or zoom.

## 0.3.1 — 2026-11-28

### Fixed

- The Astrometry button shows a ruler inside a circle near the lower-left corner of the selected photo. It follows the photo as you pan and zoom.

## 0.3.0 — 2026-11-28

### Added

- Exposure times for each photo. Multiple Messier, NGC and Caldwell selections. Degree labels, per-photo astrometry, and a Help menu with licences and credits.
- Grid, horizon and photo opacity controls are grouped in Layers.

### Added

- A beginner’s handbook opens from the atlas. Technical guides now introduce the main idea in everyday language.

- Online sky demo with all 136 Seestar images across 92 targets, linked from both READMEs.

### Changed

- Clarified contribution roles, reporting channels and the steps for importing a first observation. Offline checks now cover links, guide translations, release histories and the resource inventory.

## 0.2.0 — 2026-11-28

### Added

- French and English interface, observation types, import report and headset instructions. The browser remembers the selected language.
- English console output with `--lang en`, bilingual project documentation and a collection of writing resources.

## 0.1.0 — 2026-11-28

### Added

- WCS projection for final Seestar S50 images with stellar and deep-sky target filtering.
- Interactive sky on screen and in WebXR, a local horizon for Laval and an equatorial grid.
- Offline star background and progressive DSS2 plate loading when zoomed in.
- Messier catalogue, Polaris marker, selection of overlapping observations and photo opacity controls.
- Windows launchers, reproducible tests and continuous integration.
