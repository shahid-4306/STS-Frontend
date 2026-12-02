// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { SidebarComponent } from '../sidebar/sidebar.component';
// import { TopbarComponent } from '../topbar/topbar.component';

// @Component({
//   selector: 'app-shell',
//   standalone: true,
//   imports: [RouterOutlet, SidebarComponent, TopbarComponent],
//   styles: [
//     `
//       .app-shell {
//         display: flex;
//         min-height: 100vh;
//       }
//       .main {
//         flex: 1;
//         display: flex;
//         flex-direction: column;
//         min-width: 0;
//       }
//       .page-content {
//         padding: 26px;
//         flex: 1;
//       }
//     `,
//   ],
//   template: `
//     <div class="app-shell">
//       <app-sidebar></app-sidebar>
//       <div class="main">
//         <app-topbar></app-topbar>
//         <main class="page-content">
//           <router-outlet></router-outlet>
//         </main>
//       </div>
//     </div>
//   `,
// })
// export class AppShellComponent {}

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { TopbarComponent } from '../topbar/topbar.component';

/**
 * Layout: sidebar | (fixed header + scrolling page).
 *
 * The header must never move while the page scrolls or while the user
 * navigates between components. `position: sticky` only works while the
 * sticky element is as tall as the area it sticks inside. <app-topbar> is a
 * flex item whose height is just the header, so a sticky bar *inside* it had
 * no room to stay put and scrolled away with the page. The sticky rule is
 * therefore applied to the <app-topbar> host itself (which is a direct child
 * of the full-height .main column). The page keeps scrolling normally, so
 * printing invoices / reports is unaffected.
 */
@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent],
  styles: [
    `
      .app-shell {
        display: flex;
        min-height: 100vh;
        min-height: 100dvh;
      }
      .main {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      app-topbar {
        display: block;
        position: sticky;
        top: 0;
        z-index: 30;
        flex: 0 0 auto;
      }
      .page-content {
        padding: 26px;
        flex: 1;
        min-width: 0;
      }
      @media print {
        app-topbar {
          position: static;
        }
      }
    `,
  ],
  template: `
    <div class="app-shell">
      <app-sidebar></app-sidebar>
      <div class="main">
        <app-topbar></app-topbar>
        <main class="page-content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
})
export class AppShellComponent {}
