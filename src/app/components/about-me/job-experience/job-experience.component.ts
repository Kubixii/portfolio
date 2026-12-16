import {
  Component,
  ViewEncapsulation,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { DatePipe } from '@angular/common';
import { IMAGES } from '../../../core/constants/images';
import { JobExperienceSchema } from './job-experience.types';
import { TranslationService } from '../../../core/services/translation/translation.service';
import markdownit from 'markdown-it';

@Component({
  selector: 'po-job-experience',
  imports: [DatePipe],
  templateUrl: './job-experience.component.html',
  styleUrl: './job-experience.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class JobExperienceComponent {
  private readonly translationService = inject(TranslationService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly experience = input.required<JobExperienceSchema>();
  readonly expandOnDefault = input<boolean>(false);

  private readonly md = markdownit({
    html: false,
    breaks: true,
    linkify: true,
  });

  readonly selectedLang = this.translationService.selectedLang;

  readonly images = IMAGES;

  private readonly _isExpanded = linkedSignal(() => this.expandOnDefault());
  private readonly _hasInteracted = signal(false);

  readonly isExpanded = this._isExpanded.asReadonly();
  readonly hasInteracted = this._hasInteracted.asReadonly();

  readonly summaryHtml = computed<SafeHtml>(() => {
    const raw = this.experience().summary[this.selectedLang()] ?? '';
    return this.sanitizer.bypassSecurityTrustHtml(this.md.renderInline(raw));
  });

  readonly descriptionHtml = computed<SafeHtml>(() => {
    const raw = this.experience().description[this.selectedLang()] ?? '';
    return this.sanitizer.bypassSecurityTrustHtml(this.md.render(raw));
  });

  toggleExpand(): void {
    this._hasInteracted.set(true);
    this._isExpanded.update((expanded) => !expanded);
  }
}
