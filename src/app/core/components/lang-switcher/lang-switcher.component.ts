import { Component, computed, inject } from '@angular/core';

import { AvailableLangs } from '../../i18n/types';
import { DropdownComponent } from '../dropdown/dropdown.component';
import { TranslationService } from '../../services/translation/translation.service';

@Component({
  selector: 'po-lang-switcher',
  imports: [DropdownComponent],
  templateUrl: './lang-switcher.component.html',
  styleUrl: './lang-switcher.component.scss',
})
export class LangSwitcherComponent {
  private readonly translationService = inject(TranslationService);

  private readonly i18n = computed(() => this.translationService.i18n());

  readonly currentLang = computed(
    () => this.i18n().langSelector[this.translationService.selectedLang()],
  );

  readonly availableLangs = computed(() =>
    (Object.entries(this.i18n().langSelector) as [AvailableLangs, string][]).map(
      ([type, label]) => ({
        type,
        label,
      }),
    ),
  );

  changeLang(lang: { type: AvailableLangs; label: string }): void {
    this.translationService.setLang(lang.type);
  }
}
