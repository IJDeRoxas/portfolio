import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LucideArrowUpRight, LucideLayers } from '@lucide/angular';
import {
  KH2Directive,
  KHoverCardContent,
  KHoverCardTrigger,
  KMutedDirective,
  KSeparatorDirective,
  KSheetService,
  KToggleGroup,
  KToggleGroupItem,
} from 'kobo-ui';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from '../../../core/data/portfolio.data';
import { RevealOnScrollDirective } from '../directives/reveal-on-scroll.directive';
import { ProjectSheetComponent } from './project-sheet.component';
import { ProjectVisualComponent } from './project-visual.component';

@Component({
  selector: 'app-work-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KH2Directive,
    KMutedDirective,
    KSeparatorDirective,
    KHoverCardTrigger,
    KHoverCardContent,
    KToggleGroup,
    KToggleGroupItem,
    LucideArrowUpRight,
    LucideLayers,
    ProjectVisualComponent,
    RevealOnScrollDirective,
  ],
  template: `
    <section
      id="work"
      appRevealOnScroll
      class="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28 lg:px-12"
    >
      <!-- Header + Category Switcher (no badges) -->
      <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div class="space-y-2">
          <span
            k-muted
            class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
          >
            <svg lucideLayers [size]="13"></svg>
            <span>Selected Work</span>
          </span>
          <h2 k-h2 class="border-none pb-0 text-3xl font-semibold tracking-tight sm:text-4xl">
            Projects built with precision &amp; play
          </h2>
        </div>

        <k-toggle-group
          type="single"
          variant="outline"
          size="sm"
          class="flex-wrap justify-start sm:justify-end"
          [value]="activeCategory()"
          (valueChange)="onCategoryChange($event)"
          aria-label="Filter projects by category"
        >
          @for (cat of categories; track cat.value) {
            <button k-toggle-group-item [value]="cat.value">
              {{ cat.label }}
            </button>
          }
        </k-toggle-group>
      </div>

      <!-- Border-separated Editorial Index (Zero cards, zero nested boxes) -->
      <div class="mt-10">
        <hr k-separator />

        @for (project of filteredProjects(); track project.id) {
          <button
            type="button"
            class="group flex w-full items-start gap-4 py-6 text-left transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-3"
            [kHoverCardTrigger]="previewTemplate"
            [openDelay]="180"
            [closeDelay]="100"
            (click)="openProject(project)"
          >
            <span
              class="mt-0.5 shrink-0 font-mono text-xs text-muted-foreground sm:col-span-1 sm:mt-0"
            >
              {{ project.index }}
            </span>

            <div class="min-w-0 flex-1 sm:col-span-6">
              <div
                class="text-lg font-semibold tracking-tight text-foreground transition-transform duration-200 group-hover:translate-x-1 sm:text-xl"
              >
                {{ project.title }}
              </div>
              <p class="mt-1 text-pretty text-sm text-muted-foreground">
                {{ project.summary }}
              </p>

              <!-- Meta + tap affordance stay visible on phones -->
              <div
                class="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground sm:hidden"
              >
                <span class="font-medium text-foreground/80">{{ project.discipline }}</span>
                <span class="text-border">·</span>
                <span class="font-mono">{{ project.year }}</span>
              </div>
            </div>

            <div class="hidden text-xs text-muted-foreground sm:col-span-4 sm:block sm:text-right">
              <span class="font-medium text-foreground/80">{{ project.discipline }}</span>
              <span class="mx-2 text-border">·</span>
              <span class="font-mono">{{ project.year }}</span>
            </div>

            <div class="flex shrink-0 justify-end sm:col-span-1">
              <span
                class="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground"
              >
                <svg lucideArrowUpRight [size]="16"></svg>
              </span>
            </div>
          </button>

          <ng-template #previewTemplate>
            <k-hover-card-content class="hidden w-80 overflow-hidden p-0 lg:block">
              <div class="h-44 w-full">
                <app-project-visual
                  [kind]="project.previewKind"
                  [label]="project.stackLine"
                  [metric]="project.year"
                />
              </div>
              <div class="border-t border-border bg-popover px-4 py-3">
                <div class="text-xs font-medium text-foreground">Click row to open case study</div>
                <div class="mt-0.5 text-[11px] text-muted-foreground">{{ project.role }}</div>
              </div>
            </k-hover-card-content>
          </ng-template>

          <hr k-separator />
        }
      </div>
    </section>
  `,
})
export class WorkIndexComponent {
  private readonly sheet = inject(KSheetService);

  readonly activeCategory = signal<ProjectCategory>('all');

  protected readonly categories: readonly { value: ProjectCategory; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'product', label: 'Product' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'experiment', label: 'Experiments' },
  ];

  readonly filteredProjects = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === cat);
  });

  onCategoryChange(val: string | string[]): void {
    const next = Array.isArray(val) ? val[0] : val;
    if (next === 'all' || next === 'product' || next === 'engineering' || next === 'experiment') {
      this.activeCategory.set(next);
    } else {
      this.activeCategory.set('all');
    }
  }

  openProject(project: PortfolioProject): void {
    this.sheet.open(ProjectSheetComponent, {
      side: 'right',
      size: 'xl',
      data: project,
    });
  }
}
