import { Component } from '@angular/core';
import { LangSwitcherComponent } from '../../../core/components/lang-switcher/lang-switcher.component';
import { ThemeSwitcherComponent } from '../../../core/components/theme-switcher/theme-switcher.component';

@Component({
  selector: 'po-toolbar',
  imports: [ThemeSwitcherComponent, LangSwitcherComponent],
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
})
export class ToolbarComponent {}
