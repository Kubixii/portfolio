import { AvailableLangs } from '../../core/i18n/types';

export interface TechStackSchema {
  name: Record<AvailableLangs, string>;
  technologies: string[];
}
