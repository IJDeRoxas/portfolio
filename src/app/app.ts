import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { KToaster } from 'kobo-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, KToaster],
  template: `
    <router-outlet />
    <k-toaster />
  `,
})
export class App {}
