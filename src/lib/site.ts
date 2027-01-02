import en from '../i18n/en.json';
import zhCN from '../i18n/zh-CN.json';
import zhTW from '../i18n/zh-TW.json';
import ja from '../i18n/ja.json';
import ko from '../i18n/ko.json';
import fr from '../i18n/fr.json';
import de from '../i18n/de.json';
import es from '../i18n/es.json';
import docsEn from '../i18n/docs/en.json';
import docsZhCN from '../i18n/docs/zh-CN.json';
import docsZhTW from '../i18n/docs/zh-TW.json';
import docsJa from '../i18n/docs/ja.json';
import docsKo from '../i18n/docs/ko.json';
import docsFr from '../i18n/docs/fr.json';
import docsDe from '../i18n/docs/de.json';
import docsEs from '../i18n/docs/es.json';
import releaseNotes from '../content/release-notes.md?raw';

export const locales = ['en', 'zh-CN', 'zh-TW', 'ja', 'ko', 'fr', 'de', 'es'] as const;
export type Locale = typeof locales[number];
export const localeNames: Record<Locale, string> = {
  en: 'English', 'zh-CN': '简体中文', 'zh-TW': '繁體中文',
  ja: '日本語', ko: '한국어', fr: 'Français', de: 'Deutsch', es: 'Español',
};
export const messages: Record<Locale, typeof en> = {
  en, 'zh-CN': zhCN, 'zh-TW': zhTW, ja, ko, fr, de, es,
};
export const documents: Record<Locale, typeof docsEn> = {
  en: docsEn, 'zh-CN': docsZhCN, 'zh-TW': docsZhTW,
  ja: docsJa, ko: docsKo, fr: docsFr, de: docsDe, es: docsEs,
};
export type PageKind = 'home' | 'guide' | 'privacy' | 'changelog';

// Mirror metadata is injected only after both public installers have been verified.
// Leave all three unset to keep the existing GitHub-only manifest.
const releaseVersion = '0.0.10';
const mirrorUrl = import.meta.env.VIVIDA_MIRROR_URL ?? '';
const installerHash = import.meta.env.VIVIDA_INSTALLER_SHA256 ?? '';
const installerSize = import.meta.env.VIVIDA_INSTALLER_SIZE ?? '';
if ([mirrorUrl, installerHash, installerSize].some(Boolean) &&
    (![mirrorUrl, installerHash, installerSize].every(Boolean) ||
      mirrorUrl !== `https://download.fynxlab.com/fynx-lab/vivida-release/v${releaseVersion}/vivida-${releaseVersion}-windows-x64-setup.exe` ||
      !/^[a-f0-9]{64}$/.test(installerHash) ||
      !/^[1-9][0-9]*$/.test(installerSize) ||
      !Number.isSafeInteger(Number(installerSize)))) {
  throw new Error('Invalid or incomplete Vivida installer mirror metadata');
}
export const release = {
  version: releaseVersion,
  notes: releaseNotes,
  download: 'https://github.com/fynx-lab/vivida-release/releases/download/v0.0.10/vivida-0.0.10-windows-x64-setup.exe',
  gitee: 'https://gitee.com/z4none/vivida-release/releases/download/v0.0.10/vivida-0.0.10-windows-x64-setup.exe',
  mirror: mirrorUrl,
  sha256: installerHash,
  sizeBytes: installerSize ? Number(installerSize) : 0,
  latest: 'https://github.com/fynx-lab/vivida-release/releases/latest',
  issues: 'https://github.com/fynx-lab/vivida-release/issues',
};

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const asset = (file: string) => `${base}${file.replace(/^\//, '')}`;
export const localePath = (locale: Locale, page: PageKind = 'home') =>
  `${base}${locale === 'en' ? '' : `${locale}/`}${page === 'home' ? '' : `${page}/`}`;
