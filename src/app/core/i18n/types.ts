import { AppTheme } from '../services/theme/theme.types';

export enum AvailableLangs {
  PL = 'pl',
  EN = 'en',
}

export interface I18nScheme {
  themeSelector: Record<AppTheme, string>;
  langSelector: Record<AvailableLangs, string>;
  header: {
    name: string;
  };
}
