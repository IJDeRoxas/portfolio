import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  computed,
  inject,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  LucideArrowDownRight,
  LucideArrowUpRight,
  LucideCheck,
  LucideCopy,
  LucideSparkles,
} from '@lucide/angular';
import {
  KAvatar,
  KAvatarFallback,
  KAvatarImage,
  KButtonDirective,
  KH1Directive,
  KLeadDirective,
  KMutedDirective,
  KSeparatorDirective,
  KToastService,
  KTooltipDirective,
} from 'kobo-ui';
import { PORTFOLIO_PROFILE } from '../../../core/data/portfolio.data';
import { TECH_BUBBLES, TechBubbleIcon } from '../../../core/data/tech-bubbles.data';

interface OrbitSlotConfig {
  readonly id: number;
  readonly radiusPx: number;
  readonly orbitDurationMs: number;
  readonly orbitDelayMs: number;
  readonly reverse: boolean;
  readonly sizePx: number;
  readonly iconPx: number;
  readonly popDurationMs: number;
  readonly popDelayMs: number;
}

interface ActiveOrbitSlot extends OrbitSlotConfig {
  readonly techIndex: number;
  readonly cycle: number;
}

/**
 * Three strictly separated concentric planetary shells:
 * - Portrait outer radius ≈ 80px
 * - Shell 1 (r=112px, 44px bubbles -> 90..134px): 2 bubbles locked 180° apart, 15s CW
 * - Shell 2 (r=160px, 46px bubbles -> 137..183px): 3 bubbles locked 120° apart, 22s CCW
 * - Shell 3 (r=208px, 48px bubbles -> 184..232px): 3 bubbles locked 120° apart, 30s CW
 * Guarantees zero inter-bubble collisions and zero portrait overlaps at all times.
 */
const ORBIT_SLOTS: readonly OrbitSlotConfig[] = [
  // Shell 1 — Inner ring (r=120px, CW, 180° separation)
  {
    id: 0,
    radiusPx: 120,
    orbitDurationMs: 15000,
    orbitDelayMs: 0,
    reverse: false,
    sizePx: 44,
    iconPx: 20,
    popDurationMs: 4200,
    popDelayMs: 0,
  },
  {
    id: 1,
    radiusPx: 120,
    orbitDurationMs: 15000,
    orbitDelayMs: -7500,
    reverse: false,
    sizePx: 44,
    iconPx: 20,
    popDurationMs: 4600,
    popDelayMs: 900,
  },

  // Shell 2 — Middle ring (r=172px, CCW, 120° separation)
  {
    id: 2,
    radiusPx: 172,
    orbitDurationMs: 22000,
    orbitDelayMs: -1500,
    reverse: true,
    sizePx: 46,
    iconPx: 21,
    popDurationMs: 4500,
    popDelayMs: 450,
  },
  {
    id: 3,
    radiusPx: 172,
    orbitDurationMs: 22000,
    orbitDelayMs: -8833,
    reverse: true,
    sizePx: 46,
    iconPx: 21,
    popDurationMs: 4900,
    popDelayMs: 1350,
  },
  {
    id: 4,
    radiusPx: 172,
    orbitDurationMs: 22000,
    orbitDelayMs: -16167,
    reverse: true,
    sizePx: 46,
    iconPx: 21,
    popDurationMs: 4300,
    popDelayMs: 2100,
  },

  // Shell 3 — Outer ring (r=226px, CW, 120° separation)
  {
    id: 5,
    radiusPx: 226,
    orbitDurationMs: 30000,
    orbitDelayMs: -3000,
    reverse: false,
    sizePx: 48,
    iconPx: 22,
    popDurationMs: 4700,
    popDelayMs: 700,
  },
  {
    id: 6,
    radiusPx: 226,
    orbitDurationMs: 30000,
    orbitDelayMs: -13000,
    reverse: false,
    sizePx: 48,
    iconPx: 22,
    popDurationMs: 4400,
    popDelayMs: 1650,
  },
  {
    id: 7,
    radiusPx: 226,
    orbitDurationMs: 30000,
    orbitDelayMs: -23000,
    reverse: false,
    sizePx: 48,
    iconPx: 22,
    popDurationMs: 5000,
    popDelayMs: 2500,
  },
];

@Component({
  selector: 'app-hero-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KAvatar,
    KAvatarFallback,
    KAvatarImage,
    KButtonDirective,
    KH1Directive,
    KLeadDirective,
    KMutedDirective,
    KSeparatorDirective,
    KTooltipDirective,
    LucideArrowDownRight,
    LucideArrowUpRight,
    LucideCheck,
    LucideCopy,
    LucideSparkles,
  ],
  template: `
    <section
      id="hero"
      class="relative overflow-hidden slate-ambient-glow pt-14 pb-12 sm:pt-24 sm:pb-16"
    >
      <div class="mx-auto max-w-7xl px-6 sm:px-10 lg:px-12">
        <!-- Editorial Hero + Planetary Orbit Portrait Stage -->
        <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="min-w-0 space-y-7 lg:col-span-7">
            <p
              k-muted
              class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs uppercase tracking-widest"
            >
              <svg lucideSparkles [size]="13" class="shrink-0 text-foreground"></svg>
              <span class="min-w-0">{{ profile.roleHeadline }}</span>
            </p>

            <h1
              k-h1
              class="text-4xl font-semibold leading-[1.06] tracking-tight text-balance sm:text-5xl xl:text-6xl"
            >
              Boring, in the
              <span class="font-serif font-normal italic">best possible</span>
              way.
            </h1>

            <p
              k-lead
              class="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg xl:text-xl"
            >
              {{ profile.heroLead }}
            </p>

            <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                k-button
                variant="default"
                size="lg"
                class="w-full justify-center sm:w-auto"
                (click)="exploreWork.emit()"
              >
                <span>Explore Selected Work</span>
                <svg lucideArrowDownRight [size]="16"></svg>
              </button>

              <button
                k-button
                variant="outline"
                size="lg"
                class="w-full justify-center sm:w-auto"
                (click)="copyEmail()"
              >
                @if (copied()) {
                  <svg lucideCheck [size]="15"></svg>
                  <span>Copied email</span>
                } @else {
                  <svg lucideCopy [size]="15"></svg>
                  <span class="hidden sm:inline">{{ profile.email }}</span>
                  <span class="sm:hidden">Copy email</span>
                }
              </button>
            </div>
          </div>

          <!-- Planetary Portrait Stage with Non-Overlapping Concentric Orbits -->
          <div class="flex min-w-0 justify-center lg:col-span-5 lg:justify-end">
            <!-- Outer box matches the *scaled* visual footprint so the stage
                 never overflows narrow viewports (scale doesn't shrink layout). -->
            <div
              #stageBox
              class="relative flex aspect-square w-full max-w-[320px] items-center justify-center sm:max-w-[420px] lg:max-w-[504px]"
              (mousemove)="onPointerMove($event)"
              (mouseleave)="onPointerLeave()"
            >
              <!-- The fixed 504px stage is absolutely centered so it adds zero
                   intrinsic width to the grid; scale() shrinks it to fit. -->
              <div
                class="absolute top-1/2 left-1/2 flex h-[504px] w-[504px] items-center justify-center"
                [style.transform]="'translate(-50%, -50%) scale(' + stageScale() + ')'"
              >
                <!-- Breathing radial aura -->
                <div
                  class="aura-pulse pointer-events-none absolute inset-24 rounded-full blur-2xl"
                  style="background: radial-gradient(circle, hsl(var(--primary) / 0.22) 0%, hsl(var(--ring) / 0.14) 48%, transparent 74%);"
                ></div>

                <!-- Concentric orbital axis tracks matching the 3 shells (240px, 344px, 452px) -->
                <div
                  class="pointer-events-none absolute top-1/2 left-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/50"
                ></div>
                <div
                  class="pointer-events-none absolute top-1/2 left-1/2 h-[344px] w-[344px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/25"
                ></div>
                <div
                  class="pointer-events-none absolute top-1/2 left-1/2 h-[452px] w-[452px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/35"
                ></div>

                <!-- Central Planet: 3D interactive tilt stage + floating GitHub portrait -->
                <div
                  class="relative z-10 transition-transform duration-200 ease-out"
                  [style.transform]="tiltTransform()"
                >
                  <a
                    [href]="profile.githubUrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit Irish John De Roxas on GitHub"
                    kTooltip="Open @IJDeRoxas on GitHub"
                    kTooltipSide="bottom"
                    class="float-gentle group relative block rounded-full border-2 border-border/90 bg-background/80 p-2 shadow-2xl backdrop-blur-sm transition-all duration-300 hover:border-primary/60 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span
                      class="pointer-events-none absolute inset-0 rounded-full border border-primary/30 opacity-0 transition-opacity duration-300 group-hover:animate-ping group-hover:opacity-60"
                    ></span>

                    <k-avatar shape="circle" class="h-40 w-40 bg-secondary text-foreground">
                      <k-avatar-image
                        [src]="profile.avatarUrl"
                        alt="Irish John De Roxas GitHub profile picture"
                        class="transition-transform duration-500 group-hover:scale-105"
                      />
                      <k-avatar-fallback class="font-serif text-3xl italic">
                        {{ profile.initials }}
                      </k-avatar-fallback>
                    </k-avatar>

                    <span
                      class="absolute right-1 bottom-1 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-primary text-primary-foreground shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                      aria-hidden="true"
                    >
                      <svg lucideArrowUpRight [size]="15"></svg>
                    </span>
                  </a>
                </div>

                <!-- Revolving & popping tech bubbles on separate collision-free rings -->
                @for (slot of orbitSlots(); track slot.id) {
                  @let tech = getTech(slot.techIndex);
                  <div class="pointer-events-none absolute top-1/2 left-1/2 z-20 h-0 w-0">
                    <div
                      class="planet-orbit h-0 w-0"
                      [class.planet-orbit-ccw]="slot.reverse"
                      [class.planet-orbit-cw]="!slot.reverse"
                      [style.animationDuration.ms]="slot.orbitDurationMs"
                      [style.animationDelay.ms]="slot.orbitDelayMs"
                    >
                      <div
                        class="h-0 w-0"
                        [style.transform]="'translateX(' + slot.radiusPx + 'px)'"
                      >
                        <!-- Counter-rotate at identical speed/opposite direction so icons stay upright -->
                        <div
                          class="planet-orbit h-0 w-0"
                          [class.planet-orbit-cw]="slot.reverse"
                          [class.planet-orbit-ccw]="!slot.reverse"
                          [style.animationDuration.ms]="slot.orbitDurationMs"
                          [style.animationDelay.ms]="slot.orbitDelayMs"
                        >
                          <div class="pointer-events-auto w-max -translate-x-1/2 -translate-y-1/2">
                            <button
                              type="button"
                              (click)="popBubble(slot.id)"
                              [kTooltip]="tech.name"
                              kTooltipSide="top"
                              [attr.aria-label]="tech.name + ' — click to pop'"
                              class="group flex items-center justify-center rounded-full border border-border/90 bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-colors hover:border-primary hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              [class.bubble-rise-pop-a]="slot.cycle % 2 === 0"
                              [class.bubble-rise-pop-b]="slot.cycle % 2 === 1"
                              [style.width.px]="slot.sizePx"
                              [style.height.px]="slot.sizePx"
                              [style.animationDuration.ms]="slot.popDurationMs"
                            >
                              <svg
                                viewBox="0 0 24 24"
                                class="fill-current transition-transform duration-200 group-hover:scale-110"
                                [style.width.px]="slot.iconPx"
                                [style.height.px]="slot.iconPx"
                                aria-hidden="true"
                              >
                                <path [attr.d]="tech.path" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Continuous Typographic Craft Ticker -->
      <div class="mt-14">
        <hr k-separator />
        <div class="overflow-hidden py-4">
          <div
            class="marquee-track items-center gap-10 text-xs font-mono uppercase tracking-widest text-muted-foreground"
          >
            @for (item of repeatedMarquee; track $index) {
              <span class="inline-flex items-center gap-10 whitespace-nowrap">
                <span>{{ item }}</span>
                <span class="h-1 w-1 rounded-full bg-muted-foreground/50"></span>
              </span>
            }
          </div>
        </div>
        <hr k-separator />
      </div>
    </section>
  `,
})
export class HeroSectionComponent implements OnInit, AfterViewInit {
  private readonly toast = inject(KToastService);
  private readonly destroyRef = inject(DestroyRef);

  readonly exploreWork = output<void>();

  private readonly stageBox = viewChild.required<ElementRef<HTMLElement>>('stageBox');

  protected readonly profile = PORTFOLIO_PROFILE;
  protected readonly copied = signal(false);
  protected readonly tiltX = signal(0);
  protected readonly tiltY = signal(0);
  protected readonly tiltTransform = computed(
    () => `perspective(900px) rotateX(${this.tiltX()}deg) rotateY(${this.tiltY()}deg)`,
  );

  /** Scales the fixed 504px orbit stage down to the actual container width so the
   * visual footprint always matches the layout box (centered, never overflowing). */
  protected readonly stageScale = signal(1);

  private resizeObserver?: ResizeObserver;

  protected readonly repeatedMarquee = [
    ...PORTFOLIO_PROFILE.marqueeItems,
    ...PORTFOLIO_PROFILE.marqueeItems,
  ];

  protected readonly orbitSlots = signal<readonly ActiveOrbitSlot[]>(
    ORBIT_SLOTS.map((slot, idx) => ({
      ...slot,
      techIndex: (idx * 4) % TECH_BUBBLES.length,
      cycle: 0,
    })),
  );

  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();

  ngOnInit(): void {
    for (const slot of ORBIT_SLOTS) {
      const startTimer = setTimeout(() => {
        this.scheduleNextPop(slot.id, slot.popDurationMs);
      }, slot.popDelayMs);
      this.timers.set(slot.id, startTimer);
    }

    this.destroyRef.onDestroy(() => {
      for (const timer of this.timers.values()) {
        clearTimeout(timer);
      }
      this.timers.clear();
    });
  }

  ngAfterViewInit(): void {
    const el = this.stageBox().nativeElement;
    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        this.stageScale.set(Math.min(1, width / 504));
      }
    };
    updateScale();
    this.resizeObserver = new ResizeObserver(updateScale);
    this.resizeObserver.observe(el);
    this.destroyRef.onDestroy(() => this.resizeObserver?.disconnect());
  }

  getTech(index: number): TechBubbleIcon {
    return TECH_BUBBLES[index % TECH_BUBBLES.length];
  }

  popBubble(slotId: number): void {
    const existing = this.timers.get(slotId);
    if (existing) clearTimeout(existing);
    this.advanceSlot(slotId);
    const slotCfg = ORBIT_SLOTS.find((s) => s.id === slotId);
    if (slotCfg) {
      this.scheduleNextPop(slotId, slotCfg.popDurationMs);
    }
  }

  private scheduleNextPop(slotId: number, delayMs: number): void {
    const timer = setTimeout(() => {
      this.advanceSlot(slotId);
      this.scheduleNextPop(slotId, delayMs);
    }, delayMs);
    this.timers.set(slotId, timer);
  }

  private advanceSlot(slotId: number): void {
    this.orbitSlots.update((slots) => {
      const used = new Set(slots.filter((s) => s.id !== slotId).map((s) => s.techIndex));
      return slots.map((slot) => {
        if (slot.id !== slotId) return slot;
        const step = 2 + Math.floor(Math.random() * 5);
        let nextIndex = (slot.techIndex + step) % TECH_BUBBLES.length;
        while (used.has(nextIndex)) {
          nextIndex = (nextIndex + 1) % TECH_BUBBLES.length;
        }
        return {
          ...slot,
          techIndex: nextIndex,
          cycle: slot.cycle + 1,
        };
      });
    });
  }

  onPointerMove(event: MouseEvent): void {
    const target = event.currentTarget as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    this.tiltY.set(Number((relX * 14).toFixed(2)));
    this.tiltX.set(Number((-relY * 14).toFixed(2)));
  }

  onPointerLeave(): void {
    this.tiltX.set(0);
    this.tiltY.set(0);
  }

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      this.toast.success('Email copied to clipboard', this.profile.email);
      setTimeout(() => this.copied.set(false), 2200);
    } catch {
      this.toast.info('Reach out anytime', this.profile.email);
    }
  }
}
