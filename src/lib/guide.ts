import type { Locale } from './site';
import en from '../content/guide/en.json';
import zhCN from '../content/guide/zh-CN.json';
import zhTW from '../content/guide/zh-TW.json';
import ja from '../content/guide/ja.json';
import ko from '../content/guide/ko.json';
import fr from '../content/guide/fr.json';
import de from '../content/guide/de.json';
import es from '../content/guide/es.json';

export interface GuideSection {
  id: string;
  title: string;
  body: string[];
  image?: string;
  image_alt?: string;
  caption?: string;
}

export interface GuideShortcutGroup {
  title: string;
  items: [string, string][];
}

export interface GuideContent {
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  contents: string;
  sections: GuideSection[];
  shortcuts_title: string;
  shortcuts_intro: string;
  keys: string;
  action: string;
  groups: GuideShortcutGroup[];
}

export const guides: Record<Locale, GuideContent> = {
  en,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  ja,
  ko,
  fr,
  de,
  es,
};
