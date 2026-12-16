import { AboutMeTabs } from '../../components/about-me/about-me.types';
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
  aboutMe: {
    title: string;
    summary: {
      title: string;
      desc: string;
    };
    tabs: Record<AboutMeTabs, string>;
    noTabSelected: string;
  };
  techStack: {
    name: string;
  };
}
