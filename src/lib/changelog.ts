import type { Locale } from './site';
import en from '../content/changelog/en.json';
import zhCN from '../content/changelog/zh-CN.json';
import zhTW from '../content/changelog/zh-TW.json';
import ja from '../content/changelog/ja.json';
import ko from '../content/changelog/ko.json';
import fr from '../content/changelog/fr.json';
import de from '../content/changelog/de.json';
import es from '../content/changelog/es.json';

export interface ChangelogEntry {
  version: string;
  date: string;
  added: string[];
  fixed: string[];
}

export interface ChangelogContent {
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  latest: string;
  added: string;
  fixed: string;
  versions: ChangelogEntry[];
}

export const changelogs: Record<Locale, ChangelogContent> = {
  en,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  ko,
  fr,
  de,
  es,
};
