import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HealthScanService {

  private baseUrl = `${environment.API_URL}`;

  constructor(private http: HttpClient) { }

  getScanList(page: number, limit: number, search?: string) {

    let params = new HttpParams()
      .set('page', page)
      .set('limit', limit);

    // ✅ only add search if provided
    if (search && search.trim() !== '') {
      params = params.set('search', search.trim());
    }

    return this.http.get(`${this.baseUrl}/health-scan/list`, { params });
  }
}
