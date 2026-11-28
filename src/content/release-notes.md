## Vivida 0.0.4

Download **vivida-0.0.4-windows-x64-setup.exe** to install or upgrade the Windows x64 app. Existing preferences are retained.

### What's new

- Added ICO, PSD, and SVG thumbnails and previews, with optional Windows file associations. PSD support is limited to classic RGB composite images; SVG files are rendered at the requested preview size.
- Higher-resolution previews now decode in the background for all formats, keeping the current image interactive until the replacement is ready.
- The photo map now uses hardware-accelerated rendering by default where available. Set `VIVIDA_MAP_SOFTWARE=1` to force software rendering; in software mode, interface transitions finish immediately while GIF playback continues.
- Choose when a hidden photo map releases memory in **Settings → Map**: immediately, after 1, 5, or 15 minutes, or when the app exits. The default is 5 minutes. Returning before the deadline reuses the map. This does not delete the on-disk tile cache.
- Settings pages now show a scrollbar when content overflows, and the map memory option is a dropdown.
- Improved validation of mirror download URLs in update manifests.

The installer is not code-signed, so Windows SmartScreen may show a warning. File associations are not changed automatically. Map tile requests reveal the visible map area to the tile service; photos remain on your device.

Map data: OpenFreeMap © OpenMapTiles Data from OpenStreetMap.
