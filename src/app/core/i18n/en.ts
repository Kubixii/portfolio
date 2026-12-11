import { AvailableLangs, I18nScheme } from './types';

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
};
