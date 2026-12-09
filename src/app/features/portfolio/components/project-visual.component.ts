import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  LucideCompass,
  LucideLayers,
  LucidePlay,
  LucideSlidersHorizontal,
  LucideTerminal,
  LucideZap,
} from '@lucide/angular';
import { ProjectSlideKind } from '../../../core/data/portfolio.data';

@Component({
  selector: 'app-project-visual',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideCompass,
    LucideLayers,
    LucidePlay,
    LucideSlidersHorizontal,
    LucideTerminal,
    LucideZap,
  ],
  template: `
    <div
      class="relative flex h-full w-full flex-col justify-between overflow-hidden bg-muted/60 p-5 text-foreground"
    >
      <!-- Subtle architectural grid backdrop -->
      <div
        class="pointer-events-none absolute inset-0 opacity-35"
        style="background-image: linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px); background-size: 28px 28px;"
      ></div>

      <div
        class="relative z-10 flex items-center justify-between text-xs font-mono text-muted-foreground"
      >
        <span class="inline-flex items-center gap-1.5">
          @switch (kind()) {
            @case ('motion-canvas') {
              <svg lucideZap [size]="14"></svg>
              <span>SPRING TIMELINE</span>
            }
            @case ('design-system') {
              <svg lucideLayers [size]="14"></svg>
              <span>SEMANTIC TOKENS</span>
            }
            @case ('data-stream') {
              <svg lucideTerminal [size]="14"></svg>
              <span>TELEMETRY STREAM</span>
            }
            @case ('spatial-audio') {
              <svg lucideSlidersHorizontal [size]="14"></svg>
              <span>HARMONIC FIELD</span>
            }
            @default {
              <svg lucideCompass [size]="14"></svg>
              <span>EDITORIAL RHYTHM</span>
            }
          }
        </span>
        @if (metric()) {
          <span>{{ metric() }}</span>
        }
      </div>

      <!-- Center abstract graphic tailored per project kind -->
      <div class="relative z-10 my-auto flex items-center justify-center py-4">
        @switch (kind()) {
          @case ('motion-canvas') {
            <div class="flex w-full max-w-xs flex-col gap-3">
              <div class="flex items-center gap-3">
                <span
                  class="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <svg lucidePlay [size]="14"></svg>
                </span>
                <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                  <div
                    class="h-full w-2/3 rounded-full bg-primary transition-all duration-700"
                  ></div>
                </div>
              </div>
              <div class="grid grid-cols-4 gap-2 pt-1">
                <div class="h-10 rounded bg-primary/80"></div>
                <div class="h-10 translate-y-1.5 rounded bg-primary/50"></div>
                <div class="h-10 -translate-y-1 rounded bg-primary/30"></div>
                <div class="h-10 translate-y-0.5 rounded bg-primary/20"></div>
              </div>
            </div>
          }
          @case ('design-system') {
            <div class="grid w-full max-w-xs grid-cols-3 gap-2.5">
              <div class="h-16 rounded-md border border-border bg-background p-2">
                <div class="h-2 w-8 rounded bg-primary"></div>
                <div class="mt-2 h-1.5 w-12 rounded bg-muted-foreground/30"></div>
              </div>
              <div
                class="h-16 rounded-md border border-border bg-primary p-2 text-primary-foreground"
              >
                <div class="h-2 w-8 rounded bg-primary-foreground/80"></div>
                <div class="mt-2 h-1.5 w-12 rounded bg-primary-foreground/40"></div>
              </div>
              <div class="h-16 rounded-md border border-border bg-secondary p-2">
                <div class="h-2 w-8 rounded bg-foreground/60"></div>
                <div class="mt-2 h-1.5 w-12 rounded bg-muted-foreground/40"></div>
              </div>
            </div>
          }
          @case ('data-stream') {
            <div
              class="flex w-full max-w-xs flex-col gap-2 font-mono text-[11px] text-muted-foreground"
            >
              <div class="flex items-center justify-between border-b border-border pb-1.5">
                <span class="text-foreground">edge.tokyo-01</span>
                <span>0.42 ms</span>
              </div>
              <div class="flex items-center justify-between border-b border-border pb-1.5">
                <span class="text-foreground">edge.sgp-04</span>
                <span>0.38 ms</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-foreground">edge.fra-02</span>
                <span>0.61 ms</span>
              </div>
            </div>
          }
          @case ('spatial-audio') {
            <div class="flex h-20 items-center justify-center gap-1.5">
              @for (bar of waveBars; track $index) {
                <span
                  class="w-2 rounded-full bg-primary/80 transition-all duration-500"
                  [style.height.%]="bar"
                ></span>
              }
            </div>
          }
          @default {
            <div class="w-full max-w-xs space-y-2.5">
              <div class="font-serif text-2xl italic tracking-tight text-foreground">
                Typography as structure.
              </div>
              <div class="h-px w-full bg-border"></div>
              <div class="flex justify-between text-xs text-muted-foreground">
                <span>Chapter I</span>
                <span>Measure 62ch</span>
              </div>
            </div>
          }
        }
      </div>

      <div
        class="relative z-10 flex items-center justify-between gap-4 text-xs text-muted-foreground"
      >
        <span class="min-w-0 truncate">{{ label() }}</span>
        <span class="shrink-0 font-mono">SLATE</span>
      </div>
    </div>
  `,
})
export class ProjectVisualComponent {
  readonly kind = input.required<ProjectSlideKind>();
  readonly label = input<string>('');
  readonly metric = input<string>('');

  protected readonly waveBars = [34, 62, 88, 48, 96, 72, 42, 80, 56, 30];
}
