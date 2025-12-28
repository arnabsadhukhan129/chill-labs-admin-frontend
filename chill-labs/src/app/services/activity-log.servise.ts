import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ActivityLogService {

  private baseUrl = `${environment.API_URL}`;

  constructor(private http: HttpClient) { }

  getLogList(page: number, limit: number, search: string) {
    return this.http.get(`${this.baseUrl}/activity?page=${page}&limit=${limit}&search=${search}`);
  }


  getLogById(id: string, page?: number, limit?: number, search?: string): Observable<any> {
    let url = `${this.baseUrl}/activity/content-activity/${id}`;
    const params = new URLSearchParams();

    if (page) params.append('page', page.toString());
    if (limit) params.append('limit', limit.toString());
    if (search) params.append('search', search);

    const queryString = params.toString();
    if (queryString) {
      url += `?${queryString}`;
    }

    return this.http.get(url);
  }


}
