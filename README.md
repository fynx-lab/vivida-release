# Vivida

**English** · [简体中文](README.zh-CN.md)

**Vivida is a local image viewer for Windows.** Open a folder to browse thumbnails, zoom into large images, play animations, or find photos by where they were taken. You can also make quick edits such as cropping or resizing, all without signing in or importing your pictures into a library.

**[Download for Windows](https://github.com/fynx-lab/vivida-release/releases/latest)** · [Website](https://vivida.fynxlab.com/) · [User guide](https://vivida.fynxlab.com/guide/) · [Report an issue](https://github.com/fynx-lab/vivida-release/issues)

![Vivida in dark mode, with folders and favorites on the left and a grid of image thumbnails on the right](public/hero.png)

## Features

- **Browse by folder:** Thumbnails load on demand in the background. Resize the grid, sort by name, modification date, or file size, and bookmark folders you use often.
- **Zoom in on details:** Scroll to zoom, drag to pan, and double-click to switch between fit-to-window and actual size. When you zoom into a very large image, Vivida loads the visible area first.
- **Step through animations:** Pause GIF, animated WebP, APNG, and animated AVIF, and use the playback bar to jump to a specific frame.
- **Make quick edits:** Choose **Open in Editor** from the preview toolbar to crop, rotate, flip, or resize an image. To keep the original, save the result as a new PNG, JPEG, WebP, TIFF, or AVIF file.
- **Find photos by location:** The map shows geotagged photos from the current folder and groups nearby locations into a single marker. Photos without GPS data are still available in the grid.

![Vivida's photo map with grouped location markers and a photo preview](public/map.png)

## Supported formats

Open JPEG, PNG, WebP, TIFF, GIF, AVIF, HEIC/HEIF, BMP, TGA, ICO, and SVG files. Vivida can also preview common camera RAW formats such as DNG, ARW, NEF, and RAF, and play Lottie animations (`.lot` and `.lottie`). RAW compatibility varies by camera model and compression method. PSD support is limited to previewing the composite image in classic RGB PSD files; layer editing is not supported.

## Download and install

1. Open the [latest release](https://github.com/fynx-lab/vivida-release/releases/latest) and download the `vivida-…-windows-x64-setup.exe` installer under **Assets**.
2. Run the installer. Vivida installs for the current user without administrator privileges and keeps your settings when you upgrade. The installer is not code-signed, so Windows SmartScreen may show a warning.
3. Launch Vivida, choose a folder under **Places** or **This PC**, and click a thumbnail to open an image. The installer does not change your default image viewer.

## Privacy and feedback

Vivida opens and decodes images on your device. It does not upload photos or filenames. The photo map requests map tiles for the area you are viewing, and update checks connect to the Vivida website. See the [privacy notice](https://vivida.fynxlab.com/privacy/) for details.

This repository hosts the website source, installer downloads, and issue tracker. It does not contain the app source code. Use [GitHub Issues](https://github.com/fynx-lab/vivida-release/issues) to report bugs or suggest features. For bug reports, include your Vivida version, Windows version, and steps to reproduce the problem. Please do not post private photos or sensitive file paths.

For website development and release instructions, see the [website maintenance guide (Chinese)](docs/website-maintenance.md).
