import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  private baseUrl = `${environment.API_URL}/companies`;

  constructor(private http: HttpClient) {}

  getCompanyList(page: number, limit: number, search: string) {
    return this.http.get(`${this.baseUrl}?page=${page}&limit=${limit}&search=${search}`);
  }

  createCompany(data: any) {
    return this.http.post(`${this.baseUrl}/create`, data);
  }

  updateCompany(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  deleteCompany(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  getCompanyById(id: string) {
    return this.http.get(`${this.baseUrl}/by-id/${id}`);
  }
}
