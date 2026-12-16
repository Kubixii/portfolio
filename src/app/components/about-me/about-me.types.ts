export enum AboutMeTabs {
  SUMMARY = 'summary',
  JOB_EXPERIENCE = 'job_experience',
}

export type AboutMeTabIcon = Record<AboutMeTabs, string>;

export interface AnimationClasses {
  aboutMe: {
    enter: string;
    leave: string;
  };
  experience: {
    enter: string;
    leave: string;
  };
}
