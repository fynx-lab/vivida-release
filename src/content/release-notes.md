## Vivida 0.0.6

Download **vivida-0.0.6-windows-x64-setup.exe** to install or upgrade the Windows x64 app. Existing preferences are retained.

### What's new

- **Smoother navigation in very large images.** Vivida keeps sharp image tiles in a bounded cache and moves them with the picture as you pan. Nearby missing tiles load together in the background, with a loading indicator for areas that are still being decoded.
- **More animated images.** Play animated WebP, PNG (APNG), and AVIF files alongside GIFs. Pause and resume, drag the timeline to a frame, and loop back to the first frame when playback reaches the end.
- **Bundled RAW and Lottie codecs.** Codec DLLs installed beside Vivida add previews for common camera RAW extensions, including DNG, ARW, NEF, and RAF, and animations in `.lot` and `.lottie` files. RAW grid thumbnails use embedded camera previews when available; larger previews load in the background. Support for individual cameras and RAW compression modes varies. The codecs remain separate DLLs and can be removed from `plugins/` if you do not need them.
- **Clearer file copy feedback.** The copy and paste banner now appears below the toolbar and can be dismissed with an ×. It stays hidden until a new copy or file transfer message arrives.
- **File associations follow installed codecs.** Settings lists formats advertised by loaded plugins. Previously registered formats remain visible when a plugin is removed so you can unregister them. Windows file associations change only when you choose Register.

The installer is not code-signed, so Windows SmartScreen may show a warning. File associations are not changed automatically. Map tile requests reveal the visible map area to the tile service; photos remain on your device.

Map data: OpenFreeMap © OpenMapTiles Data from OpenStreetMap.
