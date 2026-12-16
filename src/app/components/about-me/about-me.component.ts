import { Component, computed, inject, signal } from '@angular/core';
import { aboutMeIcons, jobExperience } from './about.me.const';

import { AboutMeTabs } from './about-me.types';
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

  readonly tabs = computed(() =>
    (Object.entries(this._i18n().aboutMe.tabs) as [AboutMeTabs, string][]).map(([type, label]) => ({
      type,
      label,
      icon: aboutMeIcons[type],
    })),
  );

  selectTab(tab: AboutMeTabs): void {
    this.selectedTab.set(tab);
  }
}
