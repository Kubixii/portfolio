import { AvailableLangs, I18nScheme } from './types';

import { ENGLISH_TRANSLATIONS } from './en';
import { POLISH_TRANSLATIONS } from './pl';

export const langsMap: Record<AvailableLangs, I18nScheme> = {
  [AvailableLangs.PL]: POLISH_TRANSLATIONS,
  [AvailableLangs.EN]: ENGLISH_TRANSLATIONS,
} as const;
