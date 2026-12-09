import { Injectable, computed, inject } from '@angular/core';
import { ThemeService } from 'kobo-ui';

@Injectable({ providedIn: 'root' })
export class PortfolioThemeService {
  private readonly koboTheme = inject(ThemeService);

  readonly isDark = computed(() => this.koboTheme.isDark());

  init(): void {
    // Enforce the requested Slate base palette while preserving user light/dark preference.
    this.koboTheme.setColorTheme('slate');
  }

  toggleDark(): void {
    this.koboTheme.toggleDark();
  }

  setDark(dark: boolean): void {
    this.koboTheme.setDark(dark);
  }
}
