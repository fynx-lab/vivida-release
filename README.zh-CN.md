# Vivida

[English](README.md) · **简体中文**

**Vivida 是一款 Windows 本地图片浏览器。** 不用登录，也不用把图片导入图库。打开文件夹就能浏览缩略图、放大看细节、播放动图，也能按拍摄地点找照片，或顺手裁剪和调整图片尺寸。

**[下载 Windows 版](https://github.com/fynx-lab/vivida-release/releases/latest)** · [中文官网](https://vivida.fynxlab.com/zh-CN/) · [使用说明](https://vivida.fynxlab.com/zh-CN/guide/) · [问题反馈](https://github.com/fynx-lab/vivida-release/issues)

![Vivida 的深色界面：左侧是文件夹和收藏夹，右侧是图片缩略图网格](public/hero.png)

## 主要功能

- **按文件夹浏览**：缩略图在后台按需加载。可以调整网格大小，按名称、修改时间或文件大小排序，也可以收藏常用文件夹。
- **放大看细节**：支持滚轮缩放、拖拽平移，双击可在适应窗口和实际像素之间切换。放大超大图片时，会优先加载当前可见区域。
- **逐帧看动图**：GIF、动画 WebP、APNG 和动画 AVIF 均可暂停，并通过进度条定位到指定帧。
- **简单编辑**：在预览工具栏点击「在编辑器中打开」，即可裁剪、旋转、翻转或调整尺寸。想保留原图时，可另存为 PNG、JPEG、WebP、TIFF 或 AVIF。
- **按地点找照片**：地图会标出当前文件夹中带 GPS 信息的照片，并聚合相近的拍摄地点。没有位置信息的照片仍可在网格中查看。

![Vivida 的照片地图：相近的拍摄地点合并为标记，地图上可以预览照片](public/map.png)

## 支持的格式

可直接打开 JPEG、PNG、WebP、TIFF、GIF、AVIF、HEIC/HEIF、BMP、TGA、ICO、SVG 等图片，也可预览常见相机 RAW（如 DNG、ARW、NEF、RAF）和播放 Lottie（`.lot`、`.lottie`）。RAW 的兼容性取决于相机型号和压缩方式；PSD 仅支持预览经典 RGB 合成图，不支持编辑图层。

## 下载与安装

1. 前往 [最新版本](https://github.com/fynx-lab/vivida-release/releases/latest)，在 **Assets** 中下载 `vivida-…-windows-x64-setup.exe`。
2. 运行安装程序。Vivida 安装在当前用户账户下，不需要管理员权限，升级时会保留已有设置。安装包尚未签名，Windows SmartScreen 可能提示警告。
3. 启动 Vivida，从左侧「位置」或「此电脑」选择文件夹，点击缩略图开始看图。安装程序不会更改默认看图软件。

## 隐私与反馈

图片在本机打开和解码，不会上传照片或文件名。使用照片地图时，应用会向地图服务请求可见区域的地图瓦片；检查更新时会连接 Vivida 官网。详见[隐私说明](https://vivida.fynxlab.com/zh-CN/privacy/)。

本仓库提供官网源码、安装包下载和问题反馈，应用源码不在此仓库。欢迎在 [GitHub Issues](https://github.com/fynx-lab/vivida-release/issues) 提交问题和建议。报告问题时，附上 Vivida 版本、Windows 版本和复现步骤会更有帮助；请勿公开私人照片或敏感文件路径。

网站开发和发布流程见[网站维护文档](docs/website-maintenance.md)。
