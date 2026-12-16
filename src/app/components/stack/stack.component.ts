import { Component, inject } from '@angular/core';

import { TranslationService } from '../../core/services/translation/translation.service';
import { techStack } from './stack.consts';

@Component({
  selector: 'po-stack',
  imports: [],
  templateUrl: './stack.component.html',
  styleUrl: './stack.component.scss',
})
export class StackComponent {
  private readonly translationService = inject(TranslationService);

  readonly _i18n = this.translationService.i18n;
  readonly _selectedLang = this.translationService.selectedLang;

  readonly techStack = techStack;
}
