import { ChangeDetectionStrategy, Component, HostListener, OnInit, inject } from '@angular/core';
import { LucideArrowUp, LucideMoon, LucideSun } from '@lucide/angular';
import {
  KButtonDirective,
  KDialogService,
  KMutedDirective,
  KScrollFade,
  KSeparatorDirective,
  KSheetService,
  KToastService,
} from 'kobo-ui';
import { PORTFOLIO_PROFILE, PortfolioProject } from '../../core/data/portfolio.data';
import { PortfolioThemeService } from '../../core/services/portfolio-theme.service';
import { CommandPaletteDialogComponent } from './components/command-palette-dialog.component';
import { ContactSectionComponent } from './components/contact-section.component';
import { HeroSectionComponent } from './components/hero-section.component';
import { NavbarComponent } from './components/navbar.component';
import { ProjectSheetComponent } from './components/project-sheet.component';
import { StorySectionComponent } from './components/story-section.component';
import { WorkIndexComponent } from './components/work-index.component';

@Component({
  selector: 'app-portfolio-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavbarComponent,
    HeroSectionComponent,
    WorkIndexComponent,
    StorySectionComponent,
    ContactSectionComponent,
    KButtonDirective,
    KSeparatorDirective,
    KMutedDirective,
    KScrollFade,
    LucideArrowUp,
    LucideMoon,
    LucideSun,
  ],
  template: `
    <div class="min-h-screen bg-background text-foreground">
      <app-navbar (navigate)="scrollToSection($event)" (openCommand)="openCommandPalette()" />

      <main>
        <app-hero-section (exploreWork)="scrollToSection('work')" />
        <app-work-index />
        <app-story-section />
        <app-contact-section />
      </main>

      <footer class="mx-auto max-w-7xl px-6 pb-12 sm:px-10 lg:px-12">
        <hr k-separator class="mb-8" />
        <k-scroll-fade>
          <div class="flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
            <div class="flex items-center gap-3">
              <span class="font-serif text-base italic text-foreground">{{ profile.brand }}</span>
              <span>·</span>
              <span k-muted>Built with Angular &amp; Kobo UI (Slate)</span>
            </div>

            <div class="flex items-center gap-2">
              <button k-button variant="ghost" size="sm" (click)="theme.toggleDark()">
                @if (theme.isDark()) {
                  <svg lucideSun [size]="14"></svg>
                  <span>Light mode</span>
                } @else {
                  <svg lucideMoon [size]="14"></svg>
                  <span>Dark mode</span>
                }
              </button>

              <button k-button variant="ghost" size="sm" (click)="scrollToSection('hero')">
                <span>Back to top</span>
                <svg lucideArrowUp [size]="14"></svg>
              </button>
            </div>
          </div>
        </k-scroll-fade>
      </footer>
    </div>
  `,
})
export class PortfolioPageComponent implements OnInit {
  readonly theme = inject(PortfolioThemeService);
  private readonly dialog = inject(KDialogService);
  private readonly sheet = inject(KSheetService);
  private readonly toast = inject(KToastService);

  protected readonly profile = PORTFOLIO_PROFILE;

  ngOnInit(): void {
    this.theme.init();
  }

  @HostListener('window:keydown', ['$event'])
  onWindowKeydown(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.openCommandPalette();
    }
  }

  scrollToSection(sectionId: string): void {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  openCommandPalette(): void {
    this.dialog.open(CommandPaletteDialogComponent, {
      ariaLabel: 'Quick navigation command palette',
      data: {
        isDark: this.theme.isDark(),
        onNavigate: (id: string) => this.scrollToSection(id),
        onOpenProject: (project: PortfolioProject) => {
          this.sheet.open(ProjectSheetComponent, {
            side: 'right',
            size: 'xl',
            data: project,
          });
        },
        onToggleTheme: () => this.theme.toggleDark(),
        onCopyEmail: async () => {
          try {
            await navigator.clipboard.writeText(this.profile.email);
            this.toast.success('Email copied to clipboard', this.profile.email);
          } catch {
            this.toast.info('Contact email', this.profile.email);
          }
        },
      },
    });
  }
}
