import { AvailableLangs, I18nScheme } from '../../i18n/types';
import { Injectable, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map, startWith } from 'rxjs';

import { POLISH_TRANSLATIONS } from '../../i18n/pl';
import { langsMap } from '../../i18n/const';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private readonly router = inject(Router);

  private readonly _i18n = signal<I18nScheme>(this.getInitTranslation());
  private readonly _selectedLang = signal<AvailableLangs>(AvailableLangs.PL);

  private readonly langFromUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
      map((url) => this.extractFirstSegment(url)),
    ),
  );

  readonly i18n = this._i18n.asReadonly();
  readonly selectedLang = this._selectedLang.asReadonly();

  constructor() {
    effect(() => {
      const rawLang = this.langFromUrl();
      const resolvedLang = this.isEnumValue(rawLang) ? rawLang : AvailableLangs.PL;

      this._selectedLang.set(resolvedLang);
      this._i18n.set(langsMap[resolvedLang] ?? POLISH_TRANSLATIONS);
    });
  }

  setLang(lang: AvailableLangs): void {
    const targetLang = this.isEnumValue(lang) ? lang : AvailableLangs.PL;
    this.router.navigate([targetLang]);
  }

  private extractFirstSegment(url: string): string | undefined {
    const cleanPath = url.split('?')[0].split('#')[0].replace(/^\/+/, '');
    const [firstSegment] = cleanPath.split('/');
    return firstSegment || undefined;
  }

  private getInitTranslation(): I18nScheme {
    return POLISH_TRANSLATIONS;
  }

  private isEnumValue(value: unknown): value is AvailableLangs {
    return (
      typeof value === 'string' && Object.values(AvailableLangs).includes(value as AvailableLangs)
    );
  }
}
