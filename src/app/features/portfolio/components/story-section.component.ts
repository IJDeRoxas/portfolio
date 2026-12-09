import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  LucideBriefcase,
  LucideCodeXml,
  LucideCompass,
  LucideMonitorSmartphone,
  LucideSlidersHorizontal,
  LucideSparkles,
} from '@lucide/angular';
import {
  KAccordion,
  KAccordionPanel,
  KBlockquoteDirective,
  KEmpty,
  KEmptyDescription,
  KEmptyIcon,
  KEmptyTitle,
  KH2Directive,
  KMutedDirective,
  KPDirective,
  KResizableHandle,
  KResizablePanel,
  KResizablePanelGroup,
  KSeparatorDirective,
  KSlider,
  KSwitch,
  KTabContent,
  KTabList,
  KTabTrigger,
  KTabs,
} from 'kobo-ui';
import {
  PORTFOLIO_CRAFT,
  PORTFOLIO_EXPERIENCE,
  PORTFOLIO_PROFILE,
} from '../../../core/data/portfolio.data';
import { RevealOnScrollDirective } from '../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-story-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KTabs,
    KTabList,
    KTabTrigger,
    KTabContent,
    KAccordion,
    KAccordionPanel,
    KEmpty,
    KEmptyDescription,
    KEmptyIcon,
    KEmptyTitle,
    KResizablePanelGroup,
    KResizablePanel,
    KResizableHandle,
    KSlider,
    KSwitch,
    KH2Directive,
    KPDirective,
    KMutedDirective,
    KBlockquoteDirective,
    KSeparatorDirective,
    LucideBriefcase,
    LucideCodeXml,
    LucideCompass,
    LucideMonitorSmartphone,
    LucideSlidersHorizontal,
    LucideSparkles,
    RevealOnScrollDirective,
  ],
  template: `
    <section
      id="story"
      appRevealOnScroll
      class="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28 lg:px-12"
    >
      <div class="space-y-2">
        <span
          k-muted
          class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
        >
          <svg lucideCompass [size]="13"></svg>
          <span>Story &amp; Craft</span>
        </span>
        <h2 k-h2 class="border-none pb-0 text-3xl font-semibold tracking-tight sm:text-4xl">
          How the work takes shape
        </h2>
      </div>

      <k-tabs [(value)]="activeTab" class="mt-10 block">
        <k-tab-list class="grid w-full grid-cols-3 sm:inline-flex sm:w-auto">
          <k-tab-trigger
            value="experience"
            class="flex-1 gap-1 px-1.5 text-xs sm:flex-initial sm:gap-2 sm:px-3 sm:text-sm"
          >
            <svg lucideBriefcase [size]="14"></svg>
            <span>Experience</span>
          </k-tab-trigger>
          <k-tab-trigger
            value="craft"
            class="flex-1 gap-1 px-1.5 text-xs sm:flex-initial sm:gap-2 sm:px-3 sm:text-sm"
          >
            <svg lucideCodeXml [size]="14"></svg>
            <span class="sm:hidden">Craft</span>
            <span class="hidden sm:inline">Craft &amp; Stack</span>
          </k-tab-trigger>
          <k-tab-trigger
            value="playground"
            class="flex-1 gap-1 px-1.5 text-xs sm:flex-initial sm:gap-2 sm:px-3 sm:text-sm"
          >
            <svg lucideSlidersHorizontal [size]="14"></svg>
            <span class="sm:hidden">Split</span>
            <span class="hidden sm:inline">Interactive Split</span>
          </k-tab-trigger>
        </k-tab-list>

        <!-- Tab 1: Experience Timeline via Accordion (no nested cards) -->
        <k-tab-content value="experience" class="pt-8">
          <k-accordion variant="default">
            @for (item of experience; track item.id) {
              <k-accordion-panel
                [title]="item.role + ' — ' + item.company + ' (' + item.period + ')'"
                [defaultOpen]="$index === 0"
              >
                <div class="space-y-3 pt-1">
                  <div
                    class="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground"
                  >
                    <span>{{ item.company }} · {{ item.location }}</span>
                    <span class="font-mono">{{ item.period }}</span>
                  </div>
                  <p k-p class="mt-0 text-sm text-foreground/90">{{ item.summary }}</p>
                  <ul class="space-y-1.5 text-sm text-muted-foreground">
                    @for (highlight of item.highlights; track highlight) {
                      <li class="flex items-start gap-2.5">
                        <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary"></span>
                        <span>{{ highlight }}</span>
                      </li>
                    }
                  </ul>
                </div>
              </k-accordion-panel>
            }
          </k-accordion>
        </k-tab-content>

        <!-- Tab 2: Craft & Stack Editorial Matrix (zero pill tags) -->
        <k-tab-content value="craft" class="pt-8">
          <div class="space-y-8">
            <blockquote k-blockquote class="text-lg font-serif italic text-foreground sm:text-xl">
              {{ profile.quote }}
            </blockquote>

            <div>
              <hr k-separator />
              @for (item of craftAreas; track item.id) {
                <div class="grid gap-4 py-7 sm:grid-cols-12 sm:gap-8">
                  <div
                    class="font-mono text-xs uppercase tracking-wider text-muted-foreground sm:col-span-3"
                  >
                    {{ item.area }}
                  </div>
                  <div class="space-y-2 sm:col-span-5">
                    <h3 class="text-lg font-semibold tracking-tight text-foreground">
                      {{ item.headline }}
                    </h3>
                    <p k-p class="mt-0 text-sm leading-relaxed text-muted-foreground">
                      {{ item.description }}
                    </p>
                  </div>
                  <div
                    class="font-mono text-xs leading-relaxed text-foreground/80 sm:col-span-4 sm:text-right"
                  >
                    {{ item.toolsLine }}
                  </div>
                </div>
                <hr k-separator />
              }
            </div>
          </div>
        </k-tab-content>

        <!-- Tab 3: Live Resizable Kinetic Playground (desktop only) -->
        <k-tab-content value="playground" class="pt-8">
          @if (narrowScreen()) {
            <k-empty class="bg-muted/30 py-12">
              <k-empty-icon>
                <svg lucideMonitorSmartphone [size]="26" class="text-muted-foreground"></svg>
              </k-empty-icon>
              <k-empty-title>Screen too small</k-empty-title>
              <k-empty-description class="max-w-xs text-pretty">
                The interactive split canvas needs more room than a phone can give it. Open this on
                a tablet or desktop to drag the panels around.
              </k-empty-description>
            </k-empty>
          } @else {
            <div class="space-y-4">
              <p k-muted class="text-sm">
                Drag the center handle to resize the canvas, or tune the kinetic parameters below.
              </p>

              <k-resizable-panel-group
                direction="horizontal"
                class="h-80 w-full overflow-hidden rounded-xl border border-border"
              >
                <k-resizable-panel
                  class="flex h-full w-full flex-col justify-between bg-background p-4 sm:p-6"
                >
                  <div class="space-y-1">
                    <span class="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      Controls
                    </span>
                    <h3 class="text-lg font-semibold tracking-tight text-foreground">
                      Kinetic Rhythm Lab
                    </h3>
                  </div>

                  <div class="my-6 space-y-5">
                    <div class="space-y-2">
                      <div class="flex items-center justify-between text-xs">
                        <span class="text-muted-foreground">Wave amplitude</span>
                        <span class="font-mono text-foreground">{{ amplitude() }}%</span>
                      </div>
                      <k-slider [(value)]="amplitude" [min]="15" [max]="100" [step]="1" />
                    </div>

                    <k-switch [(checked)]="smoothMotion">
                      <span class="text-sm text-foreground">Fluid harmonic motion</span>
                    </k-switch>
                  </div>

                  <span k-muted class="text-xs">
                    Built directly with Kobo UI sliders, switches, and resizable panels.
                  </span>
                </k-resizable-panel>

                <k-resizable-handle [withHandle]="true" />

                <k-resizable-panel
                  class="flex h-full w-full flex-col justify-between bg-muted/40 p-4 sm:p-6"
                >
                  <div
                    class="flex items-center justify-between text-xs font-mono text-muted-foreground"
                  >
                    <span class="inline-flex items-center gap-1.5">
                      <svg lucideSparkles [size]="13" class="text-foreground"></svg>
                      <span>LIVE RESPONSE</span>
                    </span>
                    <span>{{ smoothMotion() ? 'ACTIVE' : 'PAUSED' }}</span>
                  </div>

                  <div class="my-auto flex h-32 items-end justify-center gap-2 py-4">
                    @for (factor of barFactors; track $index) {
                      <div
                        class="w-3 rounded-full bg-primary transition-all"
                        [style.transitionDuration.ms]="smoothMotion() ? 500 : 120"
                        [style.height.%]="
                          Math.max(12, Math.min(100, Math.round(factor * amplitude())))
                        "
                      ></div>
                    }
                  </div>

                  <p k-muted class="text-xs">
                    No nested cards — just live surface contrast and responsive geometry.
                  </p>
                </k-resizable-panel>
              </k-resizable-panel-group>
            </div>
          }
        </k-tab-content>
      </k-tabs>
    </section>
  `,
})
export class StorySectionComponent {
  protected readonly experience = PORTFOLIO_EXPERIENCE;
  protected readonly craftAreas = PORTFOLIO_CRAFT;
  protected readonly profile = PORTFOLIO_PROFILE;
  protected readonly Math = Math;

  readonly activeTab = signal('experience');
  readonly amplitude = signal(68);
  readonly smoothMotion = signal(true);

  /** The resizable playground needs room to drag — phones get a notice instead. */
  private static readonly NARROW_QUERY = '(max-width: 639px)';
  protected readonly narrowScreen = signal(
    typeof window !== 'undefined' && window.matchMedia(StorySectionComponent.NARROW_QUERY).matches,
  );
  constructor() {
    if (typeof window === 'undefined') return;
    window
      .matchMedia(StorySectionComponent.NARROW_QUERY)
      .addEventListener('change', (event) => this.narrowScreen.set(event.matches));
  }

  protected readonly barFactors = [0.45, 0.72, 0.96, 0.62, 0.88, 0.5, 0.78, 0.4];
}
