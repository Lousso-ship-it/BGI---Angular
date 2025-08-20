import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface EconomicIndicator {
  id: string;
  title: string;
  description: string;
  source: string;
  category: string[];
  country?: string;
  value: string;
  lastUpdate: string;
  frequency: string;
  year?: string;
  unit?: string;
}

export interface FinancialData {
  symbol: string;
  name?: string;
  price: number;
  change?: number;
  changePercent?: number;
  volume?: number;
  marketCap?: number;
  pe?: number;
  eps?: number;
}

export interface CompanyInfo {
  ticker: string;
  company_name?: string;
  long_business_summary?: string;
  website?: string;
  industry?: string;
  sector?: string;
  country?: string;
  city?: string;
  employees?: number;
}

export interface ChartData {
  timestamp: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  searchIndicators(query: string): Observable<EconomicIndicator[]> {
    if (!query || query.length < 2) {
      return of([]);
    }
    
    return this.http.get<EconomicIndicator[]>(`${this.baseUrl}/indicators?q=${encodeURIComponent(query)}`)
      .pipe(
        catchError(error => {
          console.error('Error searching indicators:', error);
          return of([]);
        })
      );
  }

  getFinancialData(symbol: string): Observable<FinancialData | null> {
    return this.http.get<FinancialData>(`${this.baseUrl}/financial/${symbol}`)
      .pipe(
        catchError(error => {
          console.error('Error getting financial data:', error);
          return of(null);
        })
      );
  }

  getChartData(symbol: string, period: string = '1M'): Observable<ChartData[]> {
    return this.http.get<ChartData[]>(`${this.baseUrl}/chart/${symbol}?period=${period}`)
      .pipe(
        catchError(error => {
          console.error('Error getting chart data:', error);
          return of([]);
        })
      );
  }

  getCompanies(limit: number = 10): Observable<CompanyInfo[]> {
    return this.http.get<CompanyInfo[]>(`${this.baseUrl}/companies?limit=${limit}`)
      .pipe(
        catchError(error => {
          console.error('Error getting companies:', error);
          return of([]);
        })
      );
  }

  getCompany(ticker: string): Observable<CompanyInfo | null> {
    return this.http.get<CompanyInfo>(`${this.baseUrl}/company/${ticker}`)
      .pipe(
        catchError(error => {
          console.error('Error getting company:', error);
          return of(null);
        })
      );
  }

  getEconomicIndicator(indicatorId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/economic/${indicatorId}`)
      .pipe(
        catchError(error => {
          console.error('Error getting economic indicator:', error);
          return of(null);
        })
      );
  }

  searchAll(query: string): Observable<any> {
    if (!query || query.length < 2) {
      return of({ indicators: [], companies: [], symbols: [] });
    }
    
    return this.http.get(`${this.baseUrl}/search?q=${encodeURIComponent(query)}`)
      .pipe(
        catchError(error => {
          console.error('Error in global search:', error);
          return of({ indicators: [], companies: [], symbols: [] });
        })
      );
  }
}
