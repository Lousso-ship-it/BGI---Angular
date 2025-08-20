import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Widget {
  id: number;
  type: string;
  title: string;
  dataSource: string;
  dataConnection: string;
  status: string;
  createdAt: string;
  pythonCode?: string;
}

interface Dashboard {
  id: number;
  name: string;
  active: boolean;
}

@Component({
  selector: 'app-monitor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="row g-4">
      <!-- View Toggle -->
      <div class="col-12 d-flex justify-content-center">
        <div class="btn-group bg-light rounded p-1">
          <button 
            class="btn"
            [class.btn-primary]="currentView === 'widget-builder'"
            [class.btn-outline-secondary]="currentView !== 'widget-builder'"
            (click)="setCurrentView('widget-builder')">
            Widget Builder
          </button>
          <button 
            class="btn"
            [class.btn-primary]="currentView === 'dashboard-builder'"
            [class.btn-outline-secondary]="currentView !== 'dashboard-builder'"
            (click)="setCurrentView('dashboard-builder')">
            Dashboard Builder
          </button>
        </div>
      </div>

      <!-- Widget Builder -->
      <div class="col-12" *ngIf="currentView === 'widget-builder'">
        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center mb-4">
          <div class="d-flex align-items-center gap-4">
            <div>
              <h1 class="h3 fw-bold text-dark mb-1">Widget Builder</h1>
              <p class="text-muted small mb-0">Créez et gérez des widgets réutilisables pour vos tableaux de bord</p>
            </div>
            
            <div class="d-flex align-items-center gap-4 small text-muted">
              <div class="d-flex align-items-center gap-2">
                <div class="bg-primary rounded-circle" style="width: 8px; height: 8px;"></div>
                <span>{{ widgets.length }} widgets</span>
              </div>
              <div class="d-flex align-items-center gap-2">
                <div class="bg-success rounded-circle" style="width: 8px; height: 8px;"></div>
                <span>{{ connectedWidgets }} connectés</span>
              </div>
              <div class="d-flex align-items-center gap-2">
                <div class="bg-info rounded-circle" style="width: 8px; height: 8px;"></div>
                <span>{{ pythonWidgets }} python</span>
              </div>
            </div>
          </div>

          <div class="d-flex align-items-center gap-2">
            <div class="input-group" style="width: 250px;">
              <span class="input-group-text">
                <i class="bi bi-search"></i>
              </span>
              <input 
                type="text" 
                class="form-control" 
                placeholder="Rechercher des widgets..."
                [(ngModel)]="searchQuery">
            </div>
            
            <button class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-funnel"></i> Filtrer
            </button>
            <button class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-arrow-clockwise"></i> Actualiser
            </button>
            <button class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-download"></i> Exporter
            </button>
            
            <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#createWidgetModal">
              <i class="bi bi-plus"></i> Créer Widget
            </button>
          </div>
        </div>

        <!-- Widgets Grid -->
        <div class="row g-3">
          <div class="col-md-4 col-lg-3 col-xl-2" *ngFor="let widget of filteredWidgets">
            <div class="card shadow-sm h-100">
              <div class="card-header bg-light border-bottom p-2">
                <div class="d-flex justify-content-between align-items-center">
                  <h6 class="card-title mb-0 small fw-semibold text-truncate">{{ widget.title }}</h6>
                  <div class="d-flex align-items-center gap-1">
                    <div 
                      class="rounded-circle"
                      style="width: 6px; height: 6px;"
                      [class.bg-success]="widget.status === 'connected'"
                      [class.bg-danger]="widget.status !== 'connected'">
                    </div>
                    <button class="btn btn-sm p-0" style="width: 20px; height: 20px;">
                      <i class="bi bi-pencil" style="font-size: 10px;"></i>
                    </button>
                    <button class="btn btn-sm p-0 text-danger" 
                            style="width: 20px; height: 20px;"
                            (click)="deleteWidget(widget.id)">
                      <i class="bi bi-trash" style="font-size: 10px;"></i>
                    </button>
                  </div>
                </div>
              </div>
              
              <div class="card-body p-2">
                <div class="bg-light rounded d-flex align-items-center justify-content-center text-muted mb-2" 
                     style="height: 60px;">
                  <i class="bi" 
                     [class.bi-graph-up]="widget.type === 'line-chart'"
                     [class.bi-bar-chart]="widget.type === 'bar-chart'"
                     [class.bi-pie-chart]="widget.type === 'pie-chart'"
                     [class.bi-card-text]="widget.type === 'kpi-card'"
                     [class.bi-table]="widget.type === 'table'"></i>
                </div>
                
                <div class="small">
                  <div class="d-flex justify-content-between mb-1">
                    <span class="text-muted">Type:</span>
                    <span class="fw-medium text-capitalize small">{{ widget.type.replace('-', ' ') }}</span>
                  </div>
                  <div class="d-flex justify-content-between">
                    <span class="text-muted">Source:</span>
                    <div class="d-flex align-items-center gap-1">
                      <i class="bi" 
                         [class.bi-database]="widget.dataSource === 'database'"
                         [class.bi-globe]="widget.dataSource === 'api'"
                         [class.bi-file-text]="widget.dataSource === 'csv'"
                         [class.bi-code-slash]="widget.dataSource === 'python'"
                         style="font-size: 10px;"></i>
                      <span class="fw-medium text-capitalize small">{{ widget.dataSource }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Dashboard Builder -->
      <div class="col-12" *ngIf="currentView === 'dashboard-builder'">
        <!-- Header -->
        <div class="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
          <div class="d-flex align-items-center gap-4">
            <div>
              <h1 class="h3 fw-bold text-dark mb-1">Dashboard Builder</h1>
              <p class="text-muted small mb-0">Construisez et personnalisez vos tableaux de bord financiers</p>
            </div>
            
            <div class="d-flex align-items-center gap-4 small text-muted">
              <div class="d-flex align-items-center gap-2">
                <div class="bg-primary rounded-circle" style="width: 8px; height: 8px;"></div>
                <span>{{ dashboards.length }} tableaux de bord</span>
              </div>
              <div class="d-flex align-items-center gap-2">
                <div class="bg-success rounded-circle" style="width: 8px; height: 8px;"></div>
                <span>{{ connectedWidgets }} connectés</span>
              </div>
              <div class="d-flex align-items-center gap-2">
                <div class="bg-warning rounded-circle" style="width: 8px; height: 8px;"></div>
                <span>2 en direct</span>
              </div>
            </div>
          </div>

          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-funnel"></i> Filtrer
            </button>
            <button class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-arrow-clockwise"></i> Actualiser
            </button>
            <button class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-download"></i> Exporter
            </button>
          </div>
        </div>

        <!-- Dashboard Tabs -->
        <div class="d-flex justify-content-center mb-4">
          <div class="btn-group bg-light rounded p-1 w-100" style="max-width: 600px;">
            <button 
              *ngFor="let dashboard of dashboards"
              class="btn flex-fill"
              [class.btn-primary]="dashboard.active"
              [class.btn-outline-secondary]="!dashboard.active"
              (click)="setActiveDashboard(dashboard.name)">
              {{ dashboard.name }}
            </button>
            <button class="btn btn-outline-secondary" 
                    data-bs-toggle="modal" 
                    data-bs-target="#dashboardTemplateModal">
              <i class="bi bi-plus"></i>
            </button>
          </div>
        </div>

        <!-- Dashboard Canvas -->
        <div class="card border-2">
          <div class="card-body p-4">
            <div class="d-flex justify-content-between align-items-center mb-4">
              <h2 class="h5 mb-0">Tableau de bord {{ selectedDashboard }}</h2>
            </div>

            <div class="row g-3" style="min-height: 400px;">
              <div class="col-md-4" *ngFor="let i of [1,2,3,4,5,6]">
                <div class="card border-2 border-dashed h-100" 
                     style="min-height: 200px; border-color: #dee2e6;">
                  <div class="card-body d-flex align-items-center justify-content-center">
                    <button class="btn btn-outline-secondary d-flex flex-column align-items-center gap-2"
                            data-bs-toggle="modal" 
                            data-bs-target="#widgetSelectorModal"
                            (click)="setSelectedContainer(i)">
                      <i class="bi bi-plus display-6"></i>
                      <span class="small">Ajouter Widget</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Create Widget Modal -->
    <div class="modal fade" id="createWidgetModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Créer un nouveau widget</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form>
              <div class="mb-4">
                <label class="form-label fw-medium">Type de visualisation</label>
                <div class="row g-2">
                  <div class="col-4" *ngFor="let type of widgetTypes">
                    <div class="card border-2 cursor-pointer h-100"
                         [class.border-primary]="newWidget.type === type.type"
                         (click)="selectWidgetType(type.type)">
                      <div class="card-body text-center py-3">
                        <i class="bi {{ type.icon }} h4"></i>
                        <div class="small mt-2">{{ type.label }}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="row g-3 mb-3">
                <div class="col-md-6">
                  <label class="form-label">Titre du widget</label>
                  <input type="text" class="form-control" 
                         [(ngModel)]="newWidget.title"
                         name="title"
                         placeholder="Entrez le titre du widget">
                </div>
                <div class="col-md-6">
                  <label class="form-label">Type de source de données</label>
                  <select class="form-select" [(ngModel)]="newWidget.dataSource" name="dataSource">
                    <option value="">Sélectionnez une source de données</option>
                    <option *ngFor="let source of dataSourceTypes" [value]="source.value">
                      {{ source.label }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="mb-3" *ngIf="newWidget.dataSource">
                <label class="form-label">Connexion aux données</label>
                <input *ngIf="newWidget.dataSource !== 'python'" 
                       type="text" 
                       class="form-control" 
                       [(ngModel)]="newWidget.dataConnection"
                       name="dataConnection"
                       [placeholder]="getDataConnectionPlaceholder()">
                
                <div *ngIf="newWidget.dataSource === 'python'">
                  <div class="d-flex align-items-center gap-2 text-muted mb-2">
                    <i class="bi bi-code-slash"></i>
                    <span class="small">Éditeur de script Python</span>
                  </div>
                  <textarea class="form-control font-monospace small bg-light" 
                            rows="8"
                            [(ngModel)]="newWidget.pythonCode"
                            name="pythonCode"
                            placeholder="# Script Python pour générer des données
import pandas as pd
import numpy as np

def get_data():
    # Votre logique de traitement des données ici
    data = pd.DataFrame({
        'x': range(10),
        'y': np.random.randn(10)
    })
    return data.to_dict('records')

result = get_data()"></textarea>
                </div>
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Annuler</button>
            <button type="button" class="btn btn-primary" 
                    [disabled]="!newWidget.type || !newWidget.title"
                    (click)="createWidget()" 
                    data-bs-dismiss="modal">
              Créer Widget
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Widget Selector Modal -->
    <div class="modal fade" id="widgetSelectorModal" tabindex="-1">
      <div class="modal-dialog modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Sélectionner un widget ou indicateur</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-4">
              <h6>Widgets disponibles</h6>
              <div class="row g-2">
                <div class="col-md-4" *ngFor="let widget of availableWidgets">
                  <div class="card cursor-pointer" data-bs-dismiss="modal">
                    <div class="card-body p-2">
                      <div class="d-flex align-items-center gap-2">
                        <i class="bi" 
                           [class.bi-graph-up]="widget.type === 'line-chart'"
                           [class.bi-bar-chart]="widget.type === 'bar-chart'"
                           [class.bi-pie-chart]="widget.type === 'pie-chart'"
                           [class.bi-gear]="widget.type === 'kpi-card'"></i>
                        <span class="small fw-medium">{{ widget.title }}</span>
                      </div>
                      <div class="small text-muted">{{ widget.category }}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h6>Indicateurs de la plateforme</h6>
              <div class="row g-2">
                <div class="col-md-3" *ngFor="let indicator of platformIndicators">
                  <div class="card cursor-pointer" data-bs-dismiss="modal">
                    <div class="card-body p-2">
                      <div class="small fw-medium">{{ indicator.title }}</div>
                      <div class="small text-muted">{{ indicator.source }}</div>
                    </div>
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
    .cursor-pointer {
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .cursor-pointer:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    
    .border-dashed {
      border-style: dashed !important;
    }
    
    .border-dashed:hover {
      border-color: var(--bs-primary) !important;
    }
  `]
})
export class MonitorComponent implements OnInit {
  currentView: 'widget-builder' | 'dashboard-builder' = 'widget-builder';
  searchQuery = '';
  selectedContainer: number | null = null;
  
  widgets: Widget[] = [
    {
      id: 1,
      type: 'line-chart',
      title: 'Performance S&P 500',
      dataSource: 'database',
      dataConnection: 'SELECT * FROM spx_daily_data',
      status: 'connected',
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      type: 'kpi-card',
      title: 'Indice VIX',
      dataSource: 'api',
      dataConnection: 'https://api.market.com/vix',
      status: 'connected',
      createdAt: new Date().toISOString()
    },
    {
      id: 3,
      type: 'bar-chart',
      title: 'Performance sectorielle',
      dataSource: 'python',
      dataConnection: 'sector_analysis.py',
      status: 'connected',
      createdAt: new Date().toISOString(),
      pythonCode: 'import pandas as pd\n# Code d\'analyse sectorielle'
    }
  ];

  dashboards: Dashboard[] = [
    { id: 1, name: 'Marchés', active: true },
    { id: 2, name: 'Macro', active: false },
    { id: 3, name: 'Portefeuille', active: false }
  ];

  newWidget = {
    type: '',
    title: '',
    dataSource: '',
    dataConnection: '',
    pythonCode: ''
  };

  widgetTypes = [
    { type: 'line-chart', icon: 'bi-graph-up', label: 'Graphique linéaire' },
    { type: 'bar-chart', icon: 'bi-bar-chart', label: 'Graphique en barres' },
    { type: 'pie-chart', icon: 'bi-pie-chart', label: 'Graphique circulaire' },
    { type: 'kpi-card', icon: 'bi-card-text', label: 'Carte KPI' },
    { type: 'table', icon: 'bi-table', label: 'Tableau de données' }
  ];

  dataSourceTypes = [
    { value: 'database', label: 'Base de données' },
    { value: 'api', label: 'API' },
    { value: 'csv', label: 'Fichier CSV' },
    { value: 'python', label: 'Script Python' }
  ];

  availableWidgets = [
    { id: 1, title: 'Performance S&P 500', type: 'line-chart', category: 'Marchés' },
    { id: 2, title: 'Indice VIX', type: 'kpi-card', category: 'Marchés' },
    { id: 3, title: 'Croissance PIB', type: 'bar-chart', category: 'Macro' },
    { id: 4, title: 'Taux d\'inflation', type: 'line-chart', category: 'Macro' },
    { id: 5, title: 'Valeur du portefeuille', type: 'kpi-card', category: 'Portefeuille' },
    { id: 6, title: 'Allocation d\'actifs', type: 'pie-chart', category: 'Portefeuille' }
  ];

  platformIndicators = [
    { id: 101, title: 'Capitalisation boursière', type: 'kpi', source: 'API' },
    { id: 102, title: 'Ratio P/E', type: 'metric', source: 'Base de données' },
    { id: 103, title: 'RSI', type: 'indicator', source: 'Python' },
    { id: 104, title: 'MACD', type: 'indicator', source: 'Python' },
    { id: 105, title: 'Volume', type: 'metric', source: 'API' }
  ];

  constructor() {}

  ngOnInit() {}

  get filteredWidgets(): Widget[] {
    if (!this.searchQuery) return this.widgets;
    
    return this.widgets.filter(widget =>
      widget.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      widget.type.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  get connectedWidgets(): number {
    return this.widgets.filter(w => w.status === 'connected').length;
  }

  get pythonWidgets(): number {
    return this.widgets.filter(w => w.dataSource === 'python').length;
  }

  get selectedDashboard(): string {
    return this.dashboards.find(d => d.active)?.name || '';
  }

  setCurrentView(view: 'widget-builder' | 'dashboard-builder') {
    this.currentView = view;
  }

  selectWidgetType(type: string) {
    this.newWidget.type = type;
  }

  getDataConnectionPlaceholder(): string {
    switch (this.newWidget.dataSource) {
      case 'database': return 'SELECT * FROM nom_table';
      case 'api': return 'https://api.exemple.com/data';
      case 'csv': return 'Télécharger le fichier CSV ou entrer le chemin';
      default: return '';
    }
  }

  createWidget() {
    if (this.newWidget.type && this.newWidget.title) {
      const widget: Widget = {
        id: Date.now(),
        type: this.newWidget.type,
        title: this.newWidget.title,
        dataSource: this.newWidget.dataSource,
        dataConnection: this.newWidget.dataConnection,
        status: 'connected',
        createdAt: new Date().toISOString(),
        pythonCode: this.newWidget.pythonCode
      };
      
      this.widgets.push(widget);
      this.resetNewWidget();
    }
  }

  deleteWidget(widgetId: number) {
    this.widgets = this.widgets.filter(w => w.id !== widgetId);
  }

  setActiveDashboard(dashboardName: string) {
    this.dashboards = this.dashboards.map(d => ({
      ...d,
      active: d.name === dashboardName
    }));
  }

  setSelectedContainer(containerId: number) {
    this.selectedContainer = containerId;
  }

  private resetNewWidget() {
    this.newWidget = {
      type: '',
      title: '',
      dataSource: '',
      dataConnection: '',
      pythonCode: ''
    };
  }
}
