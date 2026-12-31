## Vivida 0.0.9

Download **vivida-0.0.9-windows-x64-setup.exe** to install or upgrade the Windows x64 app. Existing preferences are retained.

### What's new

- **Fullscreen slideshow.** Press `F5` in the grid or the preview, or click the play button, to start a fullscreen slideshow. Each picture stays for 3 seconds, then the show advances and wraps around. `Space` pauses or resumes. `Left` and `Right` step manually and restart the countdown. `Esc` or `F5` returns to the window. The zoom pill and minimap are hidden during playback.
- **Sharper zoom on huge pictures.** The viewer loads detail tiles for the current zoom level, so a very large image becomes sharp as soon as you zoom past the thumbnail, with a short loading indicator while the tiles arrive. The editor does the same for the visible area, including ordinary JPEG, PNG, WebP, HEIF and PSD files as well as huge TIFFs. Above 100%, the editor shows crisp pixel blocks (`View → Pixelated zoom`, on by default).
- **Annotation tools sit above the picture.** Rectangle, ellipse, arrow, highlight, brush, number, text and mosaic are an icon bar in their own row, not floating on top of the image. You can zoom and pan while annotating. Mosaic is the rightmost tool. Drawing several strokes stays responsive, and undo or redo of those strokes restores the previous preview immediately.
- **Sort the current folder by capture time.** The grid can order pictures by EXIF capture time, newest first: Date Taken, then digitized time, then the EXIF date. A file with no readable capture time uses its local modification time in the same list. Reading happens in the background. There is no year or month filter; browsing is still one folder at a time.
- **Separate Explorer menu choices.** Settings → File associations now has two checkboxes, Browse and Edit. Browse adds “Open with Vivida” for files and folders. Edit adds “Edit with Vivida” for files only, and is unavailable when the editor is not installed beside the viewer. Turning one off leaves the other in place.
- **A fuller About page.** About shows the version, copyright (© 2026 Fynx Lab), links to the website, releases and feedback, and the licenses of bundled components. This build has no separate end-user license. The update check stays on the same page.
- **Editor window polish.** The editor uses the same icon as the viewer. Compare, split compare, undo and redo moved from the tool rail to a bar under the picture.

### Fixes

- Zooming out in the editor keeps the previous sharp patch scaled in place until the new one is ready, instead of flashing the blurry thumbnail.
- A short panorama no longer stays blurry around 10% zoom just because the picture is letterboxed inside the window.
- Markup no longer reloads the whole file on every stroke, and undo of recent strokes no longer freezes the window on a full reload.
- The settings dialog keeps the same size when you switch tabs.

The installer is not code-signed, so Windows SmartScreen may show a warning. File associations are not changed automatically. Map tile requests reveal the visible map area to the tile service; photos remain on your device.

Map data: OpenFreeMap © OpenMapTiles Data from OpenStreetMap.
