import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  LucideArrowUpRight,
  LucideAtSign,
  LucideCheck,
  LucideCopy,
  LucideGitBranch,
  LucideGlobe,
  LucideMail,
  LucideSend,
} from '@lucide/angular';
import {
  KButtonDirective,
  KFormError,
  KFormField,
  KFormHint,
  KH2Directive,
  KInputDirective,
  KLabelDirective,
  KMutedDirective,
  KPDirective,
  KSeparatorDirective,
  KTextareaDirective,
  KToastService,
  KTooltipDirective,
} from 'kobo-ui';
import { PORTFOLIO_PROFILE, PORTFOLIO_SOCIALS } from '../../../core/data/portfolio.data';
import { RevealOnScrollDirective } from '../directives/reveal-on-scroll.directive';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    KButtonDirective,
    KFormField,
    KFormError,
    KFormHint,
    KLabelDirective,
    KInputDirective,
    KTextareaDirective,
    KH2Directive,
    KPDirective,
    KMutedDirective,
    KSeparatorDirective,
    KTooltipDirective,
    LucideArrowUpRight,
    LucideAtSign,
    LucideCheck,
    LucideCopy,
    LucideGitBranch,
    LucideGlobe,
    LucideMail,
    LucideSend,
    RevealOnScrollDirective,
  ],
  template: `
    <section
      id="contact"
      appRevealOnScroll
      class="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-28 lg:px-12"
    >
      <hr k-separator class="mb-16" />

      <div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <!-- Left column: Direct invitation + social index -->
        <div class="space-y-8">
          <div class="space-y-3">
            <span
              k-muted
              class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest"
            >
              <svg lucideMail [size]="13"></svg>
              <span>Get in Touch</span>
            </span>
            <h2 k-h2 class="border-none pb-0 text-3xl font-semibold tracking-tight sm:text-4xl">
              Let's build something lively together.
            </h2>
            <p k-p class="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Whether you need an Angular frontend, a Phoenix LiveView app, a NestJS API, or
              something that pushes the browser further than it should go — drop a note anytime.
            </p>
          </div>

          <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              k-button
              variant="outline"
              class="h-11 w-full justify-center sm:h-10 sm:w-auto"
              (click)="copyEmail()"
            >
              @if (copied()) {
                <svg lucideCheck [size]="15"></svg>
                <span>Email copied</span>
              } @else {
                <svg lucideCopy [size]="15"></svg>
                <span class="hidden sm:inline">Copy {{ profile.email }}</span>
                <span class="sm:hidden">Copy email</span>
              }
            </button>
          </div>

          <div class="space-y-0">
            <hr k-separator />
            @for (link of socials; track link.id) {
              <a
                [href]="link.url"
                target="_blank"
                rel="noopener noreferrer"
                class="group flex items-center justify-between gap-3 py-3.5 text-sm transition-colors hover:text-foreground"
                [kTooltip]="'Open ' + link.label"
                kTooltipSide="left"
              >
                <span class="inline-flex shrink-0 items-center gap-3 font-medium text-foreground">
                  @switch (link.icon) {
                    @case ('git-branch') {
                      <svg lucideGitBranch [size]="15" class="shrink-0 text-muted-foreground"></svg>
                    }
                    @case ('at-sign') {
                      <svg lucideAtSign [size]="15" class="shrink-0 text-muted-foreground"></svg>
                    }
                    @case ('globe') {
                      <svg lucideGlobe [size]="15" class="shrink-0 text-muted-foreground"></svg>
                    }
                    @default {
                      <svg lucideMail [size]="15" class="shrink-0 text-muted-foreground"></svg>
                    }
                  }
                  <span>{{ link.label }}</span>
                </span>
                <span
                  class="inline-flex min-w-0 items-center gap-2 font-mono text-xs text-muted-foreground group-hover:text-foreground"
                >
                  <span class="truncate">{{ link.handle }}</span>
                  <svg
                    lucideArrowUpRight
                    [size]="14"
                    class="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  ></svg>
                </span>
              </a>
              <hr k-separator />
            }
          </div>
        </div>

        <!-- Right column: Open-canvas reactive form (no card wrapper) -->
        <form
          [formGroup]="contactForm"
          (ngSubmit)="onSubmit()"
          class="flex flex-col gap-5"
          novalidate
        >
          <input
            type="text"
            formControlName="honey"
            class="absolute -left-[9999px] h-0 w-0 opacity-0"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
          />
          <div class="grid gap-5 sm:grid-cols-2">
            <k-form-field [control]="contactForm.controls.name">
              <label k-label for="contact-name">Your name</label>
              <input
                k-input
                id="contact-name"
                type="text"
                formControlName="name"
                class="h-11 sm:h-10"
                placeholder="Alex Chen"
              />
              @if (contactForm.controls.name.invalid && contactForm.controls.name.touched) {
                <k-form-error>Please enter your name (at least 2 characters).</k-form-error>
              }
            </k-form-field>

            <k-form-field [control]="contactForm.controls.email">
              <label k-label for="contact-email">Email address</label>
              <input
                k-input
                id="contact-email"
                type="email"
                formControlName="email"
                class="h-11 sm:h-10"
                placeholder="you@domain.com"
              />
              @if (contactForm.controls.email.invalid && contactForm.controls.email.touched) {
                <k-form-error>Please enter a valid email address.</k-form-error>
              }
            </k-form-field>
          </div>

          <k-form-field [control]="contactForm.controls.message">
            <label k-label for="contact-message">Project or idea</label>
            <textarea
              k-textarea
              id="contact-message"
              rows="5"
              formControlName="message"
              [error]="contactForm.controls.message.invalid && contactForm.controls.message.touched"
              placeholder="Tell Irish a bit about what you're building, timeline, or goals..."
            ></textarea>
            <k-form-hint>Replies usually land within 1–2 business days.</k-form-hint>
            @if (contactForm.controls.message.invalid && contactForm.controls.message.touched) {
              <k-form-error>
                @if (contactForm.controls.message.hasError('required')) {
                  Please tell me a bit about your project — this field is required.
                } @else {
                  Please include at least 10 characters about your project.
                }
              </k-form-error>
            }
          </k-form-field>

          <div class="flex pt-1">
            <button
              k-button
              type="submit"
              variant="default"
              class="h-11 w-full justify-center sm:ml-auto sm:h-10 sm:w-auto"
            >
              <svg lucideSend [size]="15"></svg>
              <span>Send Message</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  `,
})
export class ContactSectionComponent {
  private readonly toast = inject(KToastService);

  protected readonly profile = PORTFOLIO_PROFILE;
  protected readonly socials = PORTFOLIO_SOCIALS;
  protected readonly copied = signal(false);

  /** Minimum gap between two sends from this browser (anti double-send). */
  private static readonly RESEND_COOLDOWN_MS = 10_000;
  private lastSentAt = 0;

  readonly contactForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    message: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(10)],
    }),
    // Honeypot: real users never fill this in — bots do. Silently dropped on submit.
    honey: new FormControl('', { nonNullable: true }),
  });

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.copied.set(true);
      this.toast.success('Email copied', this.profile.email);
      setTimeout(() => this.copied.set(false), 2200);
    } catch {
      this.toast.info('Contact email', this.profile.email);
    }
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.toast.warning(
        'Check the highlighted fields',
        'Please fill out your name, email, and message.',
      );
      return;
    }

    // Honeypot tripped — drop the message quietly (bots never reach the success path).
    if (this.contactForm.controls.honey.value.trim() !== '') {
      this.contactForm.reset();
      return;
    }

    const senderName = this.contactForm.controls.name.value.trim();
    const senderEmail = this.contactForm.controls.email.value.trim();
    const message = this.contactForm.controls.message.value.trim();

    // Optimistic send: confirm instantly, deliver in the background.
    // `keepalive` lets the request finish even if the visitor closes the tab.
    const now = Date.now();
    if (now - this.lastSentAt < ContactSectionComponent.RESEND_COOLDOWN_MS) {
      this.toast.warning('Just sent one', 'Give it a few seconds before sending another message.');
      return;
    }
    this.lastSentAt = now;

    this.contactForm.reset();
    this.toast.show({
      title: 'Note sent',
      description: `Thanks ${senderName} — your message has been sent to ${this.profile.brand}.`,
      variant: 'default',
    });

    void fetch('https://formsubmit.co/ajax/d79baf5831a29bd7b9e5cc59b1b29a04', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: senderName,
        email: senderEmail,
        message,
        _subject: `Portfolio message from ${senderName}`,
        _template: 'table',
        _captcha: 'false',
        _replyto: senderEmail,
      }),
      keepalive: true,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`FormSubmit responded with ${response.status}`);
        }
      })
      .catch(() => {
        // Background delivery failed — restore the message so it isn't lost,
        // then let the sender retry or reach out directly.
        this.contactForm.setValue({ name: senderName, email: senderEmail, message, honey: '' });
        this.toast.error(
          "Couldn't deliver your message",
          'It may not have gone through — try again, or copy the email above and reach out directly.',
        );
      });
  }
}
