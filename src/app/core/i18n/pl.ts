import { AvailableLangs, I18nScheme } from './types';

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
};
