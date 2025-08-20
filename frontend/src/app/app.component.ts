import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  template: `
    <div class="min-vh-100 bg-light">
      <!-- Navigation Header -->
      <header class="border-bottom bg-white sticky-top">
        <div class="container-fluid px-4 py-3">
          <div class="d-flex justify-content-between align-items-center">
            <div class="d-flex align-items-center gap-4">
              <a routerLink="/" class="h3 mb-0 text-decoration-none fw-bold text-dark">
                BGI
              </a>
              
              <nav class="d-flex align-items-center gap-2 text-muted small">
                <i class="bi bi-house"></i>
                <span>/</span>
                <span>app</span>
                <span>/</span>
                <span class="text-dark fw-medium">{{ currentModule }}</span>
              </nav>
            </div>

            <nav class="d-flex align-items-center gap-3">
              <a routerLink="/monitor" 
                 class="btn btn-sm d-flex align-items-center gap-2"
                 [class.btn-primary]="currentModule === 'monitor'"
                 [class.btn-outline-secondary]="currentModule !== 'monitor'">
                <i class="bi bi-display"></i>
                Monitor
              </a>

              <a routerLink="/explorer"
                 class="btn btn-sm d-flex align-items-center gap-2"
                 [class.btn-primary]="currentModule === 'explorer'"
                 [class.btn-outline-secondary]="currentModule !== 'explorer'">
                <i class="bi bi-search"></i>
                Explorer
              </a>

              <a routerLink="/terminal"
                 class="btn btn-sm d-flex align-items-center gap-2"
                 [class.btn-primary]="currentModule === 'terminal'"
                 [class.btn-outline-secondary]="currentModule !== 'terminal'">
                <i class="bi bi-terminal"></i>
                Terminal
              </a>

              <div class="vr"></div>

              <button class="btn btn-outline-secondary btn-sm">
                <i class="bi bi-gear"></i>
              </button>
              <button class="btn btn-outline-secondary btn-sm">
                <i class="bi bi-person"></i>
              </button>
            </nav>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="container-fluid px-4 py-4">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .min-vh-100 {
      min-height: 100vh;
    }
    
    .sticky-top {
      backdrop-filter: blur(10px);
      background-color: rgba(255, 255, 255, 0.95) !important;
    }
    
    .vr {
      width: 1px;
      height: 1.5rem;
    }
  `]
})
export class AppComponent {
  get currentModule(): string {
    // Simple logic to determine current module based on URL
    const path = window.location.pathname;
    if (path.includes('monitor')) return 'monitor';
    if (path.includes('terminal')) return 'terminal';
    return 'explorer';
  }
}
