import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, EconomicIndicator } from '../../services/api.service';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { Subject, Observable, of } from 'rxjs';

@Component({
  selector: 'app-explorer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="row g-4">
      <!-- Search Header -->
      <div class="col-12 text-center">
        <h1 class="h2 fw-bold mb-3">Analytics Search Engine</h1>
        <p class="text-muted mx-auto" style="max-width: 600px;">
          Recherchez parmi des milliers d'indicateurs économiques, financiers et de marché 
          provenant du FMI, de la Banque Mondiale et d'autres sources de données mondiales.
        </p>
      </div>

      <!-- Search Bar -->
      <div class="col-12">
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="position-relative">
              <div class="input-group input-group-lg">
                <span class="input-group-text">
                  <i class="bi bi-search"></i>
                </span>
                <input 
                  type="text" 
                  class="form-control" 
                  placeholder="Rechercher des indicateurs... (ex: 'PIB Canada', 'Inflation US', 'PE Ratio Tesla')"
                  [(ngModel)]="searchQuery"
                  (input)="onSearchInput($event)"
                  #searchInput>
                <button 
                  *ngIf="searchQuery" 
                  class="btn btn-outline-secondary" 
                  type="button"
                  (click)="clearSearch()">
                  <i class="bi bi-x"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Filters -->
      <div class="col-12">
        <div class="d-flex flex-wrap justify-content-center gap-2">
          <span 
            *ngFor="let filter of quickFilters" 
            class="badge bg-outline-primary px-3 py-2 cursor-pointer"
            (click)="onFilterClick(filter)"
            style="cursor: pointer;"
            [class.bg-primary]="searchQuery.toLowerCase() === filter.toLowerCase()">
            {{ filter }}
          </span>
        </div>
      </div>

      <!-- Search Results -->
      <div class="col-12" *ngIf="searchQuery">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="h4 mb-0">
            <span *ngIf="isLoading">Recherche en cours...</span>
            <span *ngIf="!isLoading">{{ searchResults.length }} résultats pour "{{ searchQuery }}"</span>
          </h2>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-secondary btn-sm">
              <i class="bi bi-funnel"></i> Filtrer
            </button>
            <button class="btn btn-outline-secondary btn-sm">
              Trier par pertinence
            </button>
          </div>
        </div>

        <div *ngIf="isLoading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Chargement...</span>
          </div>
          <p class="text-muted mt-2">Recherche d'indicateurs...</p>
        </div>

        <div *ngIf="!isLoading && searchResults.length === 0" class="text-center py-5">
          <i class="bi bi-search display-6 text-muted"></i>
          <p class="text-muted mt-2">Aucun résultat trouvé pour "{{ searchQuery }}"</p>
        </div>

        <div class="row g-4" *ngIf="!isLoading && searchResults.length > 0">
          <div class="col-12" *ngFor="let result of searchResults">
            <div class="card shadow-sm h-100">
              <div class="card-body">
                <div class="row">
                  <div class="col-lg-8">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h5 class="card-title">{{ result.title }}</h5>
                        <p class="card-text text-muted small">{{ result.description }}</p>
                      </div>
                      <button 
                        class="btn btn-outline-warning btn-sm"
                        (click)="toggleFavorite(result.title)">
                        <i class="bi" 
                           [class.bi-star]="!isFavorite(result.title)"
                           [class.bi-star-fill]="isFavorite(result.title)"
                           [class.text-warning]="isFavorite(result.title)"></i>
                      </button>
                    </div>

                    <div class="d-flex flex-wrap gap-2 mb-3">
                      <span 
                        *ngFor="let tag of result.category" 
                        class="badge bg-secondary">
                        {{ tag }}
                      </span>
                    </div>

                    <div class="row g-3 text-sm">
                      <div class="col-md-6">
                        <small><strong>Source:</strong> {{ result.source }}</small>
                      </div>
                      <div class="col-md-6">
                        <small><strong>Mis à jour:</strong> {{ result.lastUpdate | date:'short' }}</small>
                      </div>
                      <div class="col-md-6">
                        <small><strong>Fréquence:</strong> {{ result.frequency }}</small>
                      </div>
                      <div class="col-md-6">
                        <small><strong>Valeur:</strong> 
                          <span class="fw-bold text-dark">{{ result.value }}</span>
                        </small>
                      </div>
                    </div>

                    <div class="d-flex gap-2 mt-3">
                      <button class="btn btn-primary btn-sm">
                        Voir graphique
                      </button>
                      <button class="btn btn-outline-secondary btn-sm">
                        <i class="bi bi-download"></i> Exporter
                      </button>
                      <button class="btn btn-outline-secondary btn-sm">
                        Ajouter au tableau de bord
                      </button>
                    </div>
                  </div>

                  <div class="col-lg-4">
                    <div class="bg-light rounded p-4 text-center" style="height: 150px;">
                      <i class="bi bi-graph-up display-6 text-muted"></i>
                      <div class="small text-muted mt-2">Données en direct</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Favorites Section -->
      <div class="col-12" *ngIf="favorites.length > 0">
        <div class="card">
          <div class="card-body">
            <h3 class="card-title d-flex align-items-center gap-2">
              <i class="bi bi-star-fill text-warning"></i>
              Favoris ({{ favorites.length }})
            </h3>
            <div class="d-flex flex-wrap gap-2">
              <span 
                *ngFor="let favorite of favorites" 
                class="badge bg-outline-primary d-flex align-items-center gap-2 px-3 py-2">
                {{ favorite }}
                <button 
                  class="btn-close btn-close-white" 
                  style="font-size: 0.7em;"
                  (click)="toggleFavorite(favorite)">
                </button>
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Popular Indicators -->
      <div class="col-12" *ngIf="!searchQuery">
        <h2 class="h4 mb-4">Indicateurs populaires</h2>
        <div class="row g-4">
          <div class="col-md-6 col-lg-4" *ngFor="let indicator of popularIndicators">
            <div class="card shadow-sm h-100 cursor-pointer" 
                 (click)="searchForIndicator(indicator.title)"
                 style="cursor: pointer;">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <h5 class="card-title h6">{{ indicator.title }}</h5>
                  <span class="badge bg-outline-primary">{{ indicator.category }}</span>
                </div>
                <p class="card-text small text-muted mb-3">{{ indicator.description }}</p>
                <div class="d-flex justify-content-between align-items-center">
                  <span class="fw-bold">{{ indicator.value }}</span>
                  <button class="btn btn-outline-primary btn-sm">
                    Voir
                  </button>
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
    }
    
    .badge {
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .badge:hover {
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .bg-outline-primary {
      background-color: transparent;
      border: 1px solid var(--bs-primary);
      color: var(--bs-primary);
    }
    
    .bg-outline-primary:hover {
      background-color: var(--bs-primary);
      color: white;
    }
  `]
})
export class ExplorerComponent implements OnInit {
  searchQuery = '';
  searchResults: EconomicIndicator[] = [];
  favorites: string[] = [];
  isLoading = false;
  
  private searchSubject = new Subject<string>();

  quickFilters = ['Macro', 'Financier', 'ESG', 'Technique', 'Matières premières', 'Forex'];
  
  popularIndicators = [
    {
      title: 'Taux de croissance du PIB',
      category: 'macro',
      value: '2,1%',
      description: 'Croissance annuelle du produit intérieur brut'
    },
    {
      title: 'Taux d\'inflation',
      category: 'macro', 
      value: '3,2%',
      description: 'Variation annuelle de l\'indice des prix à la consommation'
    },
    {
      title: 'Taux de chômage',
      category: 'social',
      value: '5,8%',
      description: 'Chômage total en % de la population active'
    },
    {
      title: 'Balance commerciale',
      category: 'commerce',
      value: '-45,2B$',
      description: 'Balance des exportations moins importations'
    },
    {
      title: 'Investissement direct étranger',
      category: 'financier',
      value: '125,3B$',
      description: 'Flux nets d\'IDE entrants'
    },
    {
      title: 'Dette publique',
      category: 'fiscal',
      value: '98,2%',
      description: 'Dette publique en % du PIB'
    }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => {
        if (query && query.length >= 2) {
          this.isLoading = true;
          return this.apiService.searchIndicators(query);
        }
        return of([]);
      })
    ).subscribe(results => {
      this.searchResults = results;
      this.isLoading = false;
    });
  }

  onSearchInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value;
    this.searchSubject.next(this.searchQuery);
  }

  onFilterClick(filter: string) {
    this.searchQuery = filter.toLowerCase();
    this.searchSubject.next(this.searchQuery);
  }

  clearSearch() {
    this.searchQuery = '';
    this.searchResults = [];
  }

  toggleFavorite(item: string) {
    const index = this.favorites.indexOf(item);
    if (index > -1) {
      this.favorites.splice(index, 1);
    } else {
      this.favorites.push(item);
    }
  }

  isFavorite(item: string): boolean {
    return this.favorites.includes(item);
  }

  searchForIndicator(title: string) {
    this.searchQuery = title;
    this.searchSubject.next(this.searchQuery);
  }
}
