import { AppTheme, STORAGE_KEY } from './theme.types';
import { DOCUMENT, Injectable, effect, inject, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly _theme = signal<AppTheme>(this.initTheme());

  readonly theme = this._theme.asReadonly();

  constructor() {
    effect(() => {
      const currentTheme = this._theme();
      this.doc.documentElement.setAttribute('data-theme', currentTheme);
      this.saveTheme(currentTheme);
    });
  }

  setTheme(theme: AppTheme): void {
    this._theme.set(theme);
  }

  toggle(): void {
    this._theme.update((current) => (current === AppTheme.LIGHT ? AppTheme.DARK : AppTheme.LIGHT));
  }

  private initTheme(): AppTheme {
    const saved = this.getSavedTheme();
    if (saved) return saved;

    const prefersDarkMode =
      this.doc.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    return prefersDarkMode ? AppTheme.DARK : AppTheme.LIGHT;
  }

  private getSavedTheme(): AppTheme | null {
    const value = this.doc.defaultView?.localStorage.getItem(STORAGE_KEY);
    return this.isEnumValue(value) ? value : null;
  }
  private isEnumValue(value: unknown): value is AppTheme {
    return typeof value === 'string' && Object.values(AppTheme).includes(value as AppTheme);
  }

  private saveTheme(theme: AppTheme): void {
    this.doc.defaultView?.localStorage.setItem(STORAGE_KEY, theme);
  }
}
