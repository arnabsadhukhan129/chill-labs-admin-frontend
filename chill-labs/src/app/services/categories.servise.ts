import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  private baseUrl = `${environment.API_URL}`;

  constructor(private http: HttpClient) {}

  getCategoryList(page: number, limit: number, search: string) {
    return this.http.get(`${this.baseUrl}/categories?page=${page}&limit=${limit}&search=${search}`);
  }

  createCategory(data: any) {
    return this.http.post(`${this.baseUrl}/categories/create`, data);
  }

  updateCategory(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/categories/${id}`, data);
  }

  deleteCategory(id: string) {
    return this.http.delete(`${this.baseUrl}/categories/${id}`);
  }

  getCategoryById(id: string) {
    return this.http.get(`${this.baseUrl}/categories/${id}`);
  }
}
