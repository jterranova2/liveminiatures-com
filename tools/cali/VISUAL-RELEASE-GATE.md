# California visual release gate

Newark is the reference for a strong opening frame, legible depth, physically coherent lighting, and quiet controls. Do not copy the subject matter or compare arbitrary time-of-day screenshots.

1. Capture fixed 1440×900 and 390×844 shots: Statewide and NorCal at noon/clear and 21:00/cloudy, plus Bay and Sacramento at noon. Run tools/cali/visual-check.cjs. Use the same viewport, presets, time, weather fixture and reduced-motion settings for before/after. Recapture Newark at both widths for the side-by-side reviewer.
2. Hard failures: clipped/opening state at either width, blank canvas, broken city-detail transition, terrain hidden by weather, city-scale roads as dominant outlines, overlays blocking a primary feature, or a regression in labels, pan/tilt/zoom, live weather or the camera tour.
3. Two things are measured, not guessed: visual deltas from the same frames (terrain contrast/coverage and road/marker prominence), and functional tests (views, camera, desktop/mobile controls). Mark measured results separately from taste review.
4. Score 0–2 per axis: opening composition, terrain sculpting, material/lighting clarity, and visual hierarchy. 0 = defect; 1 = readable but ordinary; 2 = intended composition with no obvious issue and within reach of corresponding Newark craft. Release bar: 7/8 minimum at both widths, no 0, and no hard failure. Include evidence and the most obvious remaining miss, not just a score.
5. New cuts must improve visible frames, not just the menus. Review Sierra, coast, valley, and a city close-up. Repeat after visible changes; never label a working test build as Newark quality without actually seeing it.

