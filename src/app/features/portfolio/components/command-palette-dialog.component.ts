import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import {
  LucideArrowRight,
  LucideCompass,
  LucideCopy,
  LucideFolder,
  LucideMail,
  LucideMoon,
  LucideSun,
} from '@lucide/angular';
import {
  KCommand,
  KCommandEmpty,
  KCommandFooter,
  KCommandGroup,
  KCommandInput,
  KCommandItem,
  KCommandList,
  KCommandSeparator,
  KCommandShortcut,
  KDialog,
  KKbdDirective,
  K_DIALOG_DATA,
} from 'kobo-ui';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../../../core/data/portfolio.data';

export interface CommandPaletteData {
  readonly isDark: boolean;
  readonly onNavigate: (sectionId: string) => void;
  readonly onOpenProject: (project: PortfolioProject) => void;
  readonly onToggleTheme: () => void;
  readonly onCopyEmail: () => void;
}

@Component({
  selector: 'app-command-palette-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KDialog,
    KCommand,
    KCommandInput,
    KCommandList,
    KCommandEmpty,
    KCommandGroup,
    KCommandItem,
    KCommandSeparator,
    KCommandShortcut,
    KCommandFooter,
    KKbdDirective,
    LucideArrowRight,
    LucideCompass,
    LucideCopy,
    LucideFolder,
    LucideMail,
    LucideMoon,
    LucideSun,
  ],
  template: `
    <k-dialog size="default" class="w-[min(92vw,34rem)] max-w-xl overflow-hidden p-0">
      <k-command [(value)]="query">
        <k-command-input placeholder="Jump to a section, project, or action..." />
        <k-command-list class="max-h-[min(60vh,20rem)]">
          @if (!hasMatches()) {
            <k-command-empty>No matching destinations found.</k-command-empty>
          }

          @if (filteredSections().length > 0) {
            <k-command-group heading="Navigate">
              @for (sec of filteredSections(); track sec.id) {
                <button k-command-item (click)="navigateTo(sec.id)">
                  <svg lucideCompass [size]="15" class="mr-2 text-muted-foreground"></svg>
                  <span>{{ sec.label }}</span>
                  <k-command-shortcut>
                    <svg lucideArrowRight [size]="13"></svg>
                  </k-command-shortcut>
                </button>
              }
            </k-command-group>
          }

          @if (filteredProjects().length > 0) {
            <k-command-separator />
            <k-command-group heading="Selected Work">
              @for (project of filteredProjects(); track project.id) {
                <button k-command-item (click)="openProject(project)">
                  <svg lucideFolder [size]="15" class="mr-2 text-muted-foreground"></svg>
                  <span>{{ project.index }} · {{ project.title }}</span>
                  <k-command-shortcut>{{ project.year }}</k-command-shortcut>
                </button>
              }
            </k-command-group>
          }

          @if (filteredActions().length > 0) {
            <k-command-separator />
            <k-command-group heading="Quick Actions">
              @for (action of filteredActions(); track action.id) {
                <button k-command-item (click)="runAction(action.id)">
                  @if (action.id === 'theme') {
                    @if (data.isDark) {
                      <svg lucideSun [size]="15" class="mr-2 text-muted-foreground"></svg>
                    } @else {
                      <svg lucideMoon [size]="15" class="mr-2 text-muted-foreground"></svg>
                    }
                  } @else if (action.id === 'copy-email') {
                    <svg lucideCopy [size]="15" class="mr-2 text-muted-foreground"></svg>
                  } @else {
                    <svg lucideMail [size]="15" class="mr-2 text-muted-foreground"></svg>
                  }
                  <span>{{ action.label }}</span>
                  <k-command-shortcut>{{ action.hint }}</k-command-shortcut>
                </button>
              }
            </k-command-group>
          }
        </k-command-list>
        <k-command-footer
          class="flex items-center justify-between gap-4 border-t border-border px-3 py-2.5 text-xs text-muted-foreground"
        >
          <span class="hidden sm:inline">Use arrows to move, enter to select</span>
          <span class="inline-flex items-center gap-1">
            <kbd k-kbd>Esc</kbd>
            <span>to close</span>
          </span>
        </k-command-footer>
      </k-command>
    </k-dialog>
  `,
})
export class CommandPaletteDialogComponent {
  private readonly dialogRef = inject(DialogRef);
  readonly data = inject<CommandPaletteData>(K_DIALOG_DATA);

  readonly query = signal('');

  private readonly sections = [
    { id: 'hero', label: 'Overview' },
    { id: 'work', label: 'Selected Work' },
    { id: 'story', label: 'Story & Craft' },
    { id: 'contact', label: 'Contact' },
  ];

  private readonly actions = computed(() => [
    {
      id: 'theme',
      label: this.data.isDark ? 'Switch to Light Slate' : 'Switch to Dark Slate',
      hint: 'Theme',
    },
    {
      id: 'copy-email',
      label: 'Copy email address',
      hint: 'Clipboard',
    },
    {
      id: 'contact',
      label: 'Send a note',
      hint: 'Form',
    },
  ]);

  readonly filteredSections = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.sections;
    return this.sections.filter((s) => s.label.toLowerCase().includes(q));
  });

  readonly filteredProjects = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.discipline.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q),
    );
  });

  readonly filteredActions = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.actions();
    return this.actions().filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q),
    );
  });

  readonly hasMatches = computed(
    () =>
      this.filteredSections().length > 0 ||
      this.filteredProjects().length > 0 ||
      this.filteredActions().length > 0,
  );

  navigateTo(sectionId: string): void {
    this.dialogRef.close();
    this.data.onNavigate(sectionId);
  }

  openProject(project: PortfolioProject): void {
    this.dialogRef.close();
    this.data.onOpenProject(project);
  }

  runAction(actionId: string): void {
    this.dialogRef.close();
    if (actionId === 'theme') {
      this.data.onToggleTheme();
    } else if (actionId === 'copy-email') {
      this.data.onCopyEmail();
    } else if (actionId === 'contact') {
      this.data.onNavigate('contact');
    }
  }
}
