import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import {
  LucideArrowUpRight,
  LucideCommand,
  LucideMenu,
  LucideMoon,
  LucideSun,
  LucideX,
} from '@lucide/angular';
import {
  KButtonDirective,
  KKbdDirective,
  KNavigationMenu,
  KNavigationMenuItem,
  KNavigationMenuLink,
  KSeparatorDirective,
  KSheet,
  KSheetClose,
  KSheetConfig,
  KSheetContent,
  KSheetHeader,
  KSheetService,
  KSheetTitle,
  KTooltipDirective,
  K_SHEET_CONFIG,
} from 'kobo-ui';
import { PORTFOLIO_PROFILE } from '../../../core/data/portfolio.data';
import { PortfolioThemeService } from '../../../core/services/portfolio-theme.service';

interface NavSheetData {
  readonly onNavigate: (id: string) => void;
  readonly onOpenCommand: () => void;
}

@Component({
  selector: 'app-mobile-nav-sheet',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KSheet,
    KSheetHeader,
    KSheetTitle,
    KSheetContent,
    KSheetClose,
    KButtonDirective,
    KSeparatorDirective,
    LucideArrowUpRight,
    LucideCommand,
    LucideX,
  ],
  template: `
    <k-sheet
      side="right"
      size="sm"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      class="flex h-full w-[88vw] max-w-sm flex-col justify-between p-6"
    >
      <div>
        <k-sheet-header>
          <div class="flex flex-row items-center justify-between gap-4">
            <k-sheet-title>
              <span class="font-serif text-2xl italic tracking-tight">{{ profile.brand }}</span>
            </k-sheet-title>
            <button
              k-button
              variant="ghost"
              size="icon-sm"
              kSheetClose
              aria-label="Close navigation"
            >
              <svg lucideX [size]="16"></svg>
            </button>
          </div>
        </k-sheet-header>

        <k-sheet-content>
          <div class="mt-8 flex flex-col gap-2">
            @for (item of links; track item.id) {
              <button
                k-button
                variant="ghost"
                class="h-12 w-full justify-between px-2 text-base font-medium"
                kSheetClose
                (click)="config.data?.onNavigate(item.id)"
              >
                <span>{{ item.label }}</span>
                <svg lucideArrowUpRight [size]="16" class="text-muted-foreground"></svg>
              </button>
              <hr k-separator />
            }

            <button
              k-button
              variant="outline"
              class="mt-4 w-full justify-start gap-2"
              kSheetClose
              (click)="config.data?.onOpenCommand()"
            >
              <svg lucideCommand [size]="15"></svg>
              <span>Quick Command Palette</span>
            </button>
          </div>
        </k-sheet-content>
      </div>

      <p class="text-xs text-muted-foreground">
        {{ profile.location }}
      </p>
    </k-sheet>
  `,
})
export class MobileNavSheetComponent {
  readonly config = inject<KSheetConfig<NavSheetData>>(K_SHEET_CONFIG);
  protected readonly profile = PORTFOLIO_PROFILE;
  protected readonly links = [
    { id: 'hero', label: 'Overview' },
    { id: 'work', label: 'Selected Work' },
    { id: 'story', label: 'Story & Craft' },
    { id: 'contact', label: 'Contact' },
  ];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KNavigationMenu,
    KNavigationMenuItem,
    KNavigationMenuLink,
    KButtonDirective,
    KKbdDirective,
    KTooltipDirective,
    LucideCommand,
    LucideMenu,
    LucideMoon,
    LucideSun,
  ],
  template: `
    <header
      class="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md transition-colors"
    >
      <div
        class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-10 lg:px-12"
      >
        <a
          href="#hero"
          (click)="scrollTo($event, 'hero')"
          class="group inline-flex min-w-0 items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          <span
            class="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-primary transition-transform duration-300 group-hover:scale-125"
          ></span>
          <span class="truncate font-serif text-xl italic tracking-tight sm:text-2xl">{{
            profile.brand
          }}</span>
        </a>

        <k-navigation-menu class="hidden md:flex items-center gap-1">
          @for (item of navItems; track item.id) {
            <k-navigation-menu-item>
              <a
                kNavigationMenuLink
                [href]="'#' + item.id"
                (click)="scrollTo($event, item.id)"
                class="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {{ item.label }}
              </a>
            </k-navigation-menu-item>
          }
        </k-navigation-menu>

        <div class="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            k-button
            variant="outline"
            size="sm"
            class="hidden sm:inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
            (click)="openCommand.emit()"
            kTooltip="Open quick command palette"
            kTooltipSide="bottom"
          >
            <svg lucideCommand [size]="14"></svg>
            <span class="text-xs">Jump</span>
            <kbd k-kbd class="ml-1 text-[10px]">K</kbd>
          </button>

          <button
            k-button
            variant="ghost"
            size="icon"
            (click)="theme.toggleDark()"
            [attr.aria-label]="theme.isDark() ? 'Switch to light mode' : 'Switch to dark mode'"
            [kTooltip]="theme.isDark() ? 'Light mode' : 'Dark mode'"
            kTooltipSide="bottom"
          >
            @if (theme.isDark()) {
              <svg lucideSun [size]="18"></svg>
            } @else {
              <svg lucideMoon [size]="18"></svg>
            }
          </button>

          <button
            k-button
            variant="ghost"
            size="icon"
            class="md:hidden"
            (click)="openMobileMenu()"
            aria-label="Open navigation menu"
          >
            <svg lucideMenu [size]="18"></svg>
          </button>
        </div>
      </div>
    </header>
  `,
})
export class NavbarComponent {
  readonly theme = inject(PortfolioThemeService);
  private readonly sheet = inject(KSheetService);

  readonly navigate = output<string>();
  readonly openCommand = output<void>();

  protected readonly profile = PORTFOLIO_PROFILE;
  protected readonly navItems = [
    { id: 'work', label: 'Work' },
    { id: 'story', label: 'Story' },
    { id: 'contact', label: 'Contact' },
  ];

  scrollTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.navigate.emit(sectionId);
  }

  openMobileMenu(): void {
    this.sheet.open(MobileNavSheetComponent, {
      side: 'right',
      size: 'sm',
      data: {
        onNavigate: (id: string) => this.navigate.emit(id),
        onOpenCommand: () => this.openCommand.emit(),
      },
    });
  }
}
