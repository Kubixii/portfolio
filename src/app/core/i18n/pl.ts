import { AvailableLangs, I18nScheme } from './types';

import { AboutMeTabs } from '../../components/about-me/about-me.types';
import { AppTheme } from '../services/theme/theme.types';

export const POLISH_TRANSLATIONS: I18nScheme = {
  themeSelector: {
    [AppTheme.LIGHT]: 'Jasny',
    [AppTheme.DARK]: 'Ciemny',
  },
  langSelector: {
    [AvailableLangs.PL]: 'PL',
    [AvailableLangs.EN]: 'EN',
  },
  header: {
    name: 'Jakub Filipek',
  },
  aboutMe: {
    title: 'O mnie',
    summary: {
      title: 'Frontend Developer w Angular',
      desc: 'Rozwijam aplikacje webowe oparte na Angularze. Mam doświadczenie w pracy nad systemami ERP, implementacji interfejsów i logiki modułów, rozwijaniu współdzielonych komponentów oraz obsłudze formularzy i procesów asynchronicznych.',
    },
    tabs: {
      [AboutMeTabs.SUMMARY]: 'O mnie',
      [AboutMeTabs.JOB_EXPERIENCE]: 'Doświadczenie',
    },
    noTabSelected: 'Brak wybranej zakładki',
  },
  techStack: { name: 'Stack technologiczny' },
};
