import { AboutMeTabs, AnimationClasses } from './about-me.types';
import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { aboutMeIcons, jobExperience } from './about.me.const';

import { JobExperienceComponent } from './job-experience/job-experience.component';
import { TranslationService } from '../../core/services/translation/translation.service';

@Component({
  selector: 'po-about-me',
  imports: [JobExperienceComponent],
  templateUrl: './about-me.component.html',
  styleUrl: './about-me.component.scss',
})
export class AboutMeComponent {
  private readonly translationService = inject(TranslationService);

  readonly aboutMeTabs = AboutMeTabs;
  readonly selectedTab = signal<AboutMeTabs>(AboutMeTabs.SUMMARY);

  readonly _i18n = this.translationService.i18n;

  readonly jobExperience = jobExperience;

  readonly animationClasses = signal<AnimationClasses | null>(null);

  readonly tabs = computed(() =>
    (Object.entries(this._i18n().aboutMe.tabs) as [AboutMeTabs, string][]).map(([type, label]) => ({
      type,
      label,
      icon: aboutMeIcons[type],
    })),
  );

  constructor() {
    afterNextRender(() => {
      this.animationClasses.set({
        aboutMe: {
          enter: 'slide-in-to-right',
          leave: 'slide-out-to-left',
        },
        experience: {
          enter: 'slide-in-to-left',
          leave: 'slide-out-to-right',
        },
      });
    });
  }

  selectTab(tab: AboutMeTabs): void {
    this.selectedTab.set(tab);
  }
}
