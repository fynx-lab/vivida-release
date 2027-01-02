## Vivida 0.0.10

Upgrade from 0.0.9 with the Windows x64 installer. Existing preferences are retained.

### Fixes

- **An offline favorite no longer freezes the window.** Opening a remembered network folder that Windows already reports as disconnected shows that the disk is offline immediately, without waiting on the file system. If the drive still looks connected but the server does not answer, the window stays usable and the status changes after a few seconds. Starting Vivida when the last folder was that disk no longer hangs.
- **Sorting by capture time no longer leaves blank thumbnails.** Thumbnails that were still loading when the capture-time order arrived used to be dropped, so those pictures stayed on the empty image icon. They now appear after the folder is reordered.

The installer is not code-signed, so Windows SmartScreen may show a warning. File associations are not changed automatically. Map tile requests reveal the visible map area to the tile service; photos remain on your device.

Map data: OpenFreeMap © OpenMapTiles Data from OpenStreetMap.
