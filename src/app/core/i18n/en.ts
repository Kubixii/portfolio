import { AvailableLangs, I18nScheme } from './types';

import { AboutMeTabs } from '../../components/about-me/about-me.types';
import { AppTheme } from '../services/theme/theme.types';

export const ENGLISH_TRANSLATIONS: I18nScheme = {
  themeSelector: {
    [AppTheme.LIGHT]: 'Light',
    [AppTheme.DARK]: 'Dark',
  },
  langSelector: {
    [AvailableLangs.PL]: 'PL',
    [AvailableLangs.EN]: 'EN',
  },
  header: {
    name: 'Jakub Filipek',
  },
  aboutMe: {
    title: 'About me',
    summary: {
      title: 'Frontend Developer in Angular',
      desc: 'I build Angular web applications, with hands-on experience in ERP systems, UI and module logic implementation, shared components, forms, and asynchronous processes.',
    },
    tabs: {
      [AboutMeTabs.SUMMARY]: 'About me',
      [AboutMeTabs.JOB_EXPERIENCE]: 'Job experience',
    },
    noTabSelected: 'No tab selected',
  },
  techStack: {
    name: 'Tech stack',
  },
};
