import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private config: any;
  private configLoaded = false;

  constructor(private http: HttpClient) {}

  async loadConfig(): Promise<void> {
    try {
      this.config = await firstValueFrom(this.http.get('/assets/appsettings.json'));
      this.configLoaded = true;
      console.log('Configuration loaded:', this.config);
    } catch (error) {
      console.error('Failed to load app config:', error);
      throw error;
    }
  }

  get apiBaseUrl(): string {
    if (!this.configLoaded) {
      throw new Error('Configuration not loaded yet!');
    }
    return this.config.apiBaseUrl;
  }
}