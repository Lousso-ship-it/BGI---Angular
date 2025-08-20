import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="row g-4">
      <div class="col-12">
        <div class="card bg-dark text-light">
          <div class="card-header bg-secondary">
            <h5 class="card-title mb-0 d-flex align-items-center gap-2">
              <i class="bi bi-terminal"></i>
              Terminal Financier
            </h5>
          </div>
          <div class="card-body" style="min-height: 500px;">
            <div class="font-monospace">
              <div *ngFor="let line of terminalOutput" class="mb-1">
                <span class="text-success">$</span> {{ line }}
              </div>
              
              <div class="d-flex align-items-center">
                <span class="text-success me-2">$</span>
                <input 
                  type="text" 
                  class="form-control bg-transparent border-0 text-light font-monospace"
                  [(ngModel)]="currentCommand"
                  (keyup.enter)="executeCommand()"
                  placeholder="Tapez une commande..."
                  #commandInput>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12">
        <div class="card">
          <div class="card-header">
            <h6 class="card-title mb-0">Commandes disponibles</h6>
          </div>
          <div class="card-body">
            <div class="row g-3">
              <div class="col-md-6 col-lg-4" *ngFor="let command of availableCommands">
                <div class="border rounded p-3">
                  <div class="fw-bold text-primary">{{ command.name }}</div>
                  <div class="text-muted small">{{ command.description }}</div>
                  <div class="text-muted small mt-1">
                    <code>{{ command.usage }}</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .font-monospace {
      font-family: 'Courier New', Courier, monospace;
    }
    
    .form-control:focus {
      box-shadow: none;
      border-color: transparent;
    }
  `]
})
export class TerminalComponent {
  currentCommand = '';
  terminalOutput: string[] = [
    'Bienvenue dans le Terminal Financier',
    'Tapez "help" pour voir les commandes disponibles',
    ''
  ];

  availableCommands = [
    {
      name: 'help',
      description: 'Affiche la liste des commandes disponibles',
      usage: 'help'
    },
    {
      name: 'search',
      description: 'Recherche des indicateurs économiques',
      usage: 'search <terme>'
    },
    {
      name: 'quote',
      description: 'Obtient le prix d\'un symbole financier',
      usage: 'quote <symbole>'
    },
    {
      name: 'chart',
      description: 'Affiche un graphique pour un symbole',
      usage: 'chart <symbole> [période]'
    },
    {
      name: 'company',
      description: 'Informations sur une entreprise',
      usage: 'company <ticker>'
    },
    {
      name: 'clear',
      description: 'Efface le terminal',
      usage: 'clear'
    }
  ];

  executeCommand() {
    if (!this.currentCommand.trim()) return;

    const command = this.currentCommand.trim();
    this.terminalOutput.push(`${command}`);

    // Parse command
    const [cmd, ...args] = command.toLowerCase().split(' ');

    switch (cmd) {
      case 'help':
        this.showHelp();
        break;
      case 'clear':
        this.clearTerminal();
        break;
      case 'search':
        this.searchCommand(args.join(' '));
        break;
      case 'quote':
        this.quoteCommand(args[0]);
        break;
      case 'chart':
        this.chartCommand(args[0], args[1]);
        break;
      case 'company':
        this.companyCommand(args[0]);
        break;
      default:
        this.terminalOutput.push(`Commande non reconnue: ${cmd}`);
        this.terminalOutput.push('Tapez "help" pour voir les commandes disponibles');
        break;
    }

    this.terminalOutput.push('');
    this.currentCommand = '';
  }

  private showHelp() {
    this.terminalOutput.push('Commandes disponibles:');
    this.availableCommands.forEach(cmd => {
      this.terminalOutput.push(`  ${cmd.usage.padEnd(25)} - ${cmd.description}`);
    });
  }

  private clearTerminal() {
    this.terminalOutput = [];
  }

  private searchCommand(query: string) {
    if (!query) {
      this.terminalOutput.push('Usage: search <terme>');
      return;
    }
    this.terminalOutput.push(`Recherche d'indicateurs pour: "${query}"`);
    this.terminalOutput.push('Fonctionnalité en cours de développement...');
  }

  private quoteCommand(symbol: string) {
    if (!symbol) {
      this.terminalOutput.push('Usage: quote <symbole>');
      return;
    }
    this.terminalOutput.push(`Récupération du prix pour: ${symbol.toUpperCase()}`);
    this.terminalOutput.push('Fonctionnalité en cours de développement...');
  }

  private chartCommand(symbol: string, period?: string) {
    if (!symbol) {
      this.terminalOutput.push('Usage: chart <symbole> [période]');
      return;
    }
    const timeframe = period || '1M';
    this.terminalOutput.push(`Génération du graphique pour: ${symbol.toUpperCase()} (${timeframe})`);
    this.terminalOutput.push('Fonctionnalité en cours de développement...');
  }

  private companyCommand(ticker: string) {
    if (!ticker) {
      this.terminalOutput.push('Usage: company <ticker>');
      return;
    }
    this.terminalOutput.push(`Informations de l'entreprise pour: ${ticker.toUpperCase()}`);
    this.terminalOutput.push('Fonctionnalité en cours de développement...');
  }
}
