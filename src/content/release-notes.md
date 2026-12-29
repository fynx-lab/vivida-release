## Vivida 0.0.8

Download **vivida-0.0.8-windows-x64-setup.exe** to install or upgrade the Windows x64 app. Existing preferences are retained.

### What's new

- **A complete non-destructive editor.** The separate editor now supports cropping, resizing, rotating and flipping, arbitrary-angle straightening, perspective correction, brightness/contrast/saturation/temperature adjustment, metadata stripping, output quality settings and a size estimate. Every edit is a step in an operation chain: undo, redo, jump through the history panel, compare with the original, or split-compare side by side. Saving, exporting and copying always rebuild the result from the original at full resolution.
- **Annotations and privacy redaction.** Draw rectangles, ellipses, arrows, highlights, freehand brush strokes and numbered badges, or click the picture and type text directly on it (Enter confirms, Esc cancels; the Chinese input method candidate window follows the caret). Shapes preview live while dragging, colors come from a full color picker, and thin/standard/thick widths use dot buttons. Mosaic, blur and solid-color redaction rectangles cover sensitive areas.
- **More ways to finish and reuse edits.** Export single-page PDF, copy the edited image to the clipboard as full resolution, save JPEG rotations, flips and aligned crops losslessly, duplicate a tab as a variant, restore the previous editing session, and apply a reusable recipe (orientation, straighten, light/color, long-edge resize) to many images at once without overwriting originals by default.
- **Much faster huge-image loading.** Large uncompressed CMYK TIFFs are now sampled directly from the needed rows and columns instead of decoding the entire file: a 138174 × 4205, 2.3 GB painting loads its thumbnail and preview in about 30 ms instead of about 28 seconds. The viewer reads the real pixel size from the TIFF header even when Windows WIC cannot open the file, so zooming to 100% loads sharp detail tiles.
- **Minimap for huge images.** Images wider or taller than 8192 pixels (or over 32 megapixels) show an overview map in the bottom-left corner of the viewer. Click or drag it to move the view; clicking while fitted to the window switches to 100% at that position.
- **Viewer and desktop polish.** Opening a picture from Explorer or the command line now loads its folder so Back shows the other pictures. Image-grid and viewer context menus have complete, aligned icons. Drag files or folders onto the viewer to open them. The editor follows the viewer's dark/light theme live. Optional Explorer "Open with Vivida" / "Edit with Vivida" verbs and a taskbar jump list (where supported by Windows) are available in Settings.

The installer is not code-signed, so Windows SmartScreen may show a warning. File associations are not changed automatically. Map tile requests reveal the visible map area to the tile service; photos remain on your device.

Map data: OpenFreeMap © OpenMapTiles Data from OpenStreetMap.
