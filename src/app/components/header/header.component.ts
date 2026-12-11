import { Component, inject } from '@angular/core';

import { BlockComponent } from '../../core/components/block/block.component';
import { LangSwitcherComponent } from '../../core/components/lang-switcher/lang-switcher.component';
import { ThemeSwitcherComponent } from '../../core/components/theme-switcher/theme-switcher.component';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { TranslationService } from '../../core/services/translation/translation.service';

@Component({
  selector: 'po-header',
  imports: [BlockComponent, ToolbarComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private readonly translationService = inject(TranslationService);

  readonly i18n = this.translationService.i18n;
}
