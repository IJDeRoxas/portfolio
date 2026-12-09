import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LucideArrowUpRight, LucideGitBranch, LucideX } from '@lucide/angular';
import {
  KAspectRatio,
  KBlockquoteDirective,
  KButtonDirective,
  KCarousel,
  KCarouselContent,
  KCarouselItem,
  KCarouselNext,
  KCarouselPrevious,
  KMutedDirective,
  KPDirective,
  KSeparatorDirective,
  KSheet,
  KSheetClose,
  KSheetConfig,
  KSheetContent,
  KSheetDescription,
  KSheetFooter,
  KSheetHeader,
  KSheetTitle,
  K_SHEET_CONFIG,
} from 'kobo-ui';
import { PortfolioProject } from '../../../core/data/portfolio.data';
import { ProjectVisualComponent } from './project-visual.component';

@Component({
  selector: 'app-project-sheet',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KSheet,
    KSheetHeader,
    KSheetTitle,
    KSheetDescription,
    KSheetContent,
    KSheetFooter,
    KSheetClose,
    KAspectRatio,
    KCarousel,
    KCarouselContent,
    KCarouselItem,
    KCarouselPrevious,
    KCarouselNext,
    KButtonDirective,
    KSeparatorDirective,
    KPDirective,
    KMutedDirective,
    KBlockquoteDirective,
    LucideArrowUpRight,
    LucideGitBranch,
    LucideX,
    ProjectVisualComponent,
  ],
  template: `
    <k-sheet
      side="right"
      size="xl"
      role="dialog"
      aria-modal="true"
      [attr.aria-label]="project.title"
      class="flex h-full w-full flex-col justify-between overflow-y-auto p-5 sm:w-3/4 sm:p-8"
    >
      <div>
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0 flex-1">
            <k-sheet-header>
              <span k-muted class="font-mono text-xs uppercase tracking-wider">
                {{ project.index }} · {{ project.discipline }} · {{ project.year }}
              </span>
              <k-sheet-title>
                <span class="text-xl font-semibold tracking-tight sm:text-3xl">{{
                  project.title
                }}</span>
              </k-sheet-title>
              <k-sheet-description>
                <span class="text-sm sm:text-base">{{ project.summary }}</span>
              </k-sheet-description>
            </k-sheet-header>
          </div>
          <button
            k-button
            variant="ghost"
            size="icon-sm"
            kSheetClose
            class="shrink-0"
            aria-label="Close project details"
          >
            <svg lucideX [size]="16"></svg>
          </button>
        </div>

        <k-sheet-content>
          <div class="mt-6 space-y-6">
            <!-- Interactive media carousel -->
            <k-carousel class="w-full overflow-hidden">
              <k-carousel-content>
                @for (slide of project.slides; track slide.id) {
                  <k-carousel-item>
                    <div class="space-y-2.5">
                      <k-aspect-ratio
                        [ratio]="16 / 9"
                        class="overflow-hidden rounded-lg border border-border"
                      >
                        <app-project-visual
                          [kind]="slide.kind"
                          [label]="slide.caption"
                          [metric]="slide.metric"
                        />
                      </k-aspect-ratio>
                      <p k-muted class="text-xs">{{ slide.caption }}</p>
                    </div>
                  </k-carousel-item>
                }
              </k-carousel-content>
              <div class="mt-3 flex items-center justify-end gap-2">
                <button k-carousel-previous class="static translate-x-0 translate-y-0"></button>
                <button k-carousel-next class="static translate-x-0 translate-y-0"></button>
              </div>
            </k-carousel>

            <hr k-separator />

            <!-- Clean typographic metadata (no badges/tags) -->
            <div class="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <span k-muted class="block text-xs uppercase tracking-wider">Role</span>
                <span class="mt-1 block font-medium text-foreground">{{ project.role }}</span>
              </div>
              <div>
                <span k-muted class="block text-xs uppercase tracking-wider">Craft & Stack</span>
                <span class="mt-1 block font-medium break-words text-foreground">{{
                  project.stackLine
                }}</span>
              </div>
            </div>

            <hr k-separator />

            <!-- Narrative -->
            <div class="space-y-5">
              <div class="space-y-1.5">
                <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  The Challenge
                </h4>
                <p k-p class="mt-0 leading-relaxed text-foreground/90">{{ project.problem }}</p>
              </div>

              <div class="space-y-1.5">
                <h4 class="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Approach
                </h4>
                <p k-p class="mt-0 leading-relaxed text-foreground/90">{{ project.approach }}</p>
              </div>

              <blockquote k-blockquote class="text-sm text-foreground">
                Outcome: {{ project.outcome }}
              </blockquote>
            </div>
          </div>
        </k-sheet-content>
      </div>

      <k-sheet-footer>
        <div class="flex w-full items-center gap-2.5 sm:w-auto">
          <a
            k-button
            variant="outline"
            class="flex-1 justify-center sm:flex-initial"
            [href]="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg lucideGitBranch [size]="15"></svg>
            <span>Source</span>
          </a>
          @if (project.liveUrl) {
            <a
              k-button
              variant="default"
              class="flex-1 justify-center sm:flex-initial"
              [href]="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Visit Live</span>
              <svg lucideArrowUpRight [size]="15"></svg>
            </a>
          }
        </div>
        <button k-button variant="ghost" kSheetClose class="w-full justify-center sm:w-auto">
          Close
        </button>
      </k-sheet-footer>
    </k-sheet>
  `,
})
export class ProjectSheetComponent {
  private readonly config = inject<KSheetConfig<PortfolioProject>>(K_SHEET_CONFIG);
  readonly project = this.config.data as PortfolioProject;
}
