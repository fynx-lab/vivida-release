# Vivida

Public landing page, Windows installer downloads, and issue tracker for Vivida. The source repository is private.

Download the current per-user Windows x64 installer from [Releases](https://github.com/fynx-lab/vivida-release/releases/latest). Installation does not require administrator privileges.

## Website

The landing page, user guide, and privacy/terms draft are an Astro static site available in eight languages. The custom GitHub Pages domain serves English at `https://vivida.fynxlab.com/`, with translations at `/<locale>/` (and localized `/guide/` and `/privacy/` pages). The old `fynx-lab.github.io/vivida-release/` URLs redirect to the custom domain; they do not supply a second independent site. To work locally with Node.js 24:

```sh
npm ci
npm run build
npm run preview
```

`npm run build` validates both locale catalogs and all 24 generated pages, their links, metadata, and sitemap. The GitHub Actions workflow in `.github/workflows/deploy.yml` publishes `dist` to GitHub Pages. Keep Pages configured to use **GitHub Actions** and the `vivida.fynxlab.com` custom domain, not the branch-root legacy build. `public/CNAME` travels with the built site; keep Astro `site` set to the custom HTTPS origin without a `/vivida-release` base. Do not commit `dist` or `node_modules`.

For a new installer release, first publish and verify the stable GitHub Release and its installer asset. Then update `release.version` and `release.download` in `src/lib/site.ts`, keep `src/content/release-notes.md` identical to the Release body, and update the expected download URL in `scripts/check-site.mjs`. Run `npm run build` to validate the generated `/update.json` manifest against the homepage installer URL; after deployment, check the live manifest and test the new app's update check. Do not advertise an unpublished or draft version. The full Windows release checklist is in the app repository at `docs/releasing.md`. The optional dual-source update manifest is enabled at build time only when all three environment variables are supplied: `VIVIDA_MIRROR_URL` (`https://download.fynxlab.com/fynx-lab/vivida-release/vX.Y.Z/vivida-X.Y.Z-windows-x64-setup.exe`), `VIVIDA_INSTALLER_SHA256` (lowercase hex), and `VIVIDA_INSTALLER_SIZE` (decimal bytes). Without all three the build fails, unless all three are unset (GitHub-only manifest). The Pages workflow supplies the verified v0.0.3 URL, SHA-256, and size as public build metadata; update all three together for each new release. Local builds without these variables still produce a GitHub-only manifest. New client builds should verify `VIVIDA_UPDATE_MIRROR_HOST=download.fynxlab.com` in the CMake cache (the source default; existing build caches can retain an older empty value). An unset hostname leaves app downloads disabled. The public path has four components: GitHub owner, repository, exact release tag, and asset filename. The former `/vivida/...` path is unsupported. Verify both endpoints against the release hash before changing the build metadata. The mirror server is a lazy cache of public GitHub Releases; it is not a CI upload destination. Older 0.0.2 clients still use the GitHub API and must be upgraded manually. Privacy/terms text is a general draft and requires legal review before being relied on as a legal document. The application and release assets live outside this website project.
