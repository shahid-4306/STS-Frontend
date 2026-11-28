import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastContainerComponent } from './components/toast/toast-container.component';
import { SessionTimeoutService } from './services/session-timeout.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToastContainerComponent],
  template: `
    <router-outlet></router-outlet>
    <app-toast-container></app-toast-container>
    <div id="printArea"></div>
  `,
})
export class AppComponent {
  title = 'Tanveer Ledger';

  // Instantiating the service starts the idle / offline / back-button watchers.
  constructor(_session: SessionTimeoutService) {}
}