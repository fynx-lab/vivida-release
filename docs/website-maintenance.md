# Vivida 网站维护

本仓库包含 Vivida 的公开落地页、使用说明、更新日志、隐私与用户协议草稿、更新清单以及 Windows 安装包的 GitHub Releases 和 Issues 入口；应用源码位于另一个私有仓库。

## 本地开发

网站使用 Astro 和 Node.js 24。英文页面位于 `https://vivida.fynxlab.com/`，其他七种语言位于对应的 `/<locale>/` 路径；使用说明、更新日志和隐私页面也各有独立的本地化地址（如 `/changelog/`、`/zh-CN/changelog/`）。旧的 `fynx-lab.github.io/vivida-release/` 地址会重定向到自定义域名，不是第二个独立站点。

```sh
npm ci
npm run build
npm run preview
```

`npm run build` 校验八种语言、全部 32 个静态页面、链接、元数据、站点地图和镜像下载行为。更新日志的内容位于 `src/content/changelog/<locale>.json`（每个语言独立一份，按版本从新到旧列出 `added` 和 `fixed`）；新增版本时同步更新所有语言并保持版本列表一致，`scripts/check-site.mjs` 会校验。使用说明的内容位于 `src/content/guide/<locale>.json`（分区正文、配图与 alt/caption、三组快捷键），配图放在 `public/guide/` 或 `public/` 根目录；各语言的 section id、配图路径与快捷键行数必须一致，也由 `check-site.mjs` 校验。GitHub Actions 工作流 `.github/workflows/deploy.yml` 将 `dist` 发布到 GitHub Pages。Pages 应保持以 **GitHub Actions** 为发布源，并使用 `vivida.fynxlab.com` 自定义域名；不要改回仓库根目录的旧站点。`public/CNAME` 会随站点发布，Astro 的 `site` 应使用不含 `/vivida-release` 前缀的 HTTPS 自定义域名。不要提交 `dist` 或 `node_modules`。

## 发布新安装包

1. 先发布并核验稳定版 GitHub Release 及其安装文件，不要在正式发布前展示草稿版本。应用端完整验收和发布步骤见私有应用仓库的 `docs/releasing.md`。
2. 将核验过的同一份安装包发布到 Gitee 仓库 `z4none/vivida-release`。使用相同的正式标签 `vX.Y.Z` 和附件文件名，在未登录状态下完整下载并确认大小、SHA-256 与 GitHub 资产一致。Gitee 只保留最新 **3** 个正式发行版：新版本及落地页链接确认可用后，再删除更旧的 Gitee 发行版；不要删除 GitHub 历史资产。只有明确重发同一版本时才替换对应附件，并重新核验哈希。发布前检查 Gitee 附件总容量（普通仓库目前为 1 GB）。
3. 同步更新 `src/lib/site.ts` 中的 `releaseVersion`、`release.download` 和 `release.gitee`、`src/content/release-notes.md`（内容与 Release 正文一致），以及 `scripts/check-site.mjs` 中的 GitHub 和 Gitee 预期下载 URL。Gitee 链接只在简体中文落地页显示，仅供网页手动下载；不写入 `update.json`，也不取代 `download.fynxlab.com` 的应用内更新镜像。产品 README 通过 `/releases/latest` 指向最新稳定版，不需要随发布修改版本号。
4. 如启用镜像，同时更新 `.github/workflows/deploy.yml` 中的 `VIVIDA_MIRROR_URL`、`VIVIDA_INSTALLER_SHA256` 和 `VIVIDA_INSTALLER_SIZE`。三个值必须同时提供，并与实际发布文件的路径、大小和 SHA-256 一致。构建时三个值全都不提供则生成只含 GitHub 下载地址的清单；仅提供部分值会构建失败。本地无这些变量时的构建结果不等于生产环境的双来源清单。
5. 运行 `npm run build`，检查生成的 `dist/update.json` 与首页下载地址一致；部署后再核验线上清单，并测试应用内更新检查。新版客户端应检查 CMake 缓存中的 `VIVIDA_UPDATE_MIRROR_HOST=download.fynxlab.com`；旧缓存可能保留空值，导致应用内下载不可用。

镜像 URL 使用四段发布路径：GitHub 所有者、仓库、精确发布 tag 和安装包文件名，格式为 `https://download.fynxlab.com/fynx-lab/vivida-release/vX.Y.Z/vivida-X.Y.Z-windows-x64-setup.exe`。旧的 `/vivida/...` 路径不受支持。镜像服务仅按需缓存公开 GitHub Release，不是 CI 上传目标；修改工作流元数据前须校验镜像和 GitHub 文件的哈希一致。旧版 0.0.2 客户端仍使用 GitHub API，须由用户自行升级。

隐私与用户协议页面仍是一般性草稿，正式作为法律文件使用前应接受法律审阅。
