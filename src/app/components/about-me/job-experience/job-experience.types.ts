import { AvailableLangs } from '../../../core/i18n/types';

export interface JobExperienceSchema {
  company: string;
  startAt: string;
  endAt: string;
  location: string;
  summary: Record<AvailableLangs, string>;
  description: Record<AvailableLangs, string>;
}
