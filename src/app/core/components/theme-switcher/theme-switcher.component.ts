import { Component, computed, inject, input, signal } from '@angular/core';

import { AppTheme } from '../../services/theme/theme.types';
import { DropdownComponent } from '../dropdown/dropdown.component';
import { IMAGES } from '../../constants/images';
import { SwitcherMode } from './theme-switcher.types';
import { ThemeService } from '../../services/theme/theme.service';
import { TranslationService } from '../../services/translation/translation.service';

@Component({
  selector: 'po-theme-switcher',
  imports: [DropdownComponent],
  templateUrl: './theme-switcher.component.html',
  styleUrl: './theme-switcher.component.scss',
})
export class ThemeSwitcherComponent {
  readonly mode = input<SwitcherMode>('toggle');

  private readonly themeService = inject(ThemeService);
  private readonly translationService = inject(TranslationService);

  private readonly i18n = this.translationService.i18n;

  readonly appTheme = AppTheme;

  readonly isDarkTheme = computed(() => this.themeService.theme() === this.appTheme.DARK);

  readonly indicatorImage = computed(() => (this.isDarkTheme() ? IMAGES.MOON : IMAGES.SUN));

  readonly currentTheme = computed(() => this.i18n().themeSelector[this.themeService.theme()]);

  readonly availableThemes = computed(() =>
    (Object.entries(this.i18n().themeSelector) as [AppTheme, string][]).map(([type, label]) => ({
      type,
      label,
    })),
  );

  changeTheme(theme: { type: AppTheme; label: string }): void {
    this.themeService.setTheme(theme.type);
  }

  toggleTheme(): void {
    this.themeService.toggle();
  }
}
