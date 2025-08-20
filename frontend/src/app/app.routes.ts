import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/explorer', pathMatch: 'full' },
  { 
    path: 'explorer', 
    loadComponent: () => import('./components/explorer/explorer.component').then(m => m.ExplorerComponent)
  },
  { 
    path: 'monitor', 
    loadComponent: () => import('./components/monitor/monitor.component').then(m => m.MonitorComponent)
  },
  { 
    path: 'terminal', 
    loadComponent: () => import('./components/terminal/terminal.component').then(m => m.TerminalComponent)
  },
  { path: '**', redirectTo: '/explorer' }
];
