import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SubCategoriesService {

  private baseUrl = `${environment.API_URL}`;

  constructor(private http: HttpClient) {}

  getSubCategoryList(page: number, limit: number , search: string) {
    return this.http.get(`${this.baseUrl}/sub-categories?page=${page}&limit=${limit}&search=${search}`);
  }

  createSubCategory(data: any) {
    return this.http.post(`${this.baseUrl}/sub-categories/create`, data);
  }

  updateSubCategory(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/sub-categories/${id}`, data);
  }

  deleteSubCategory(id: string) {
    return this.http.delete(`${this.baseUrl}/sub-categories/${id}`);
  }

  getSubCategoryById(id: string) {
    return this.http.get(`${this.baseUrl}/sub-categories/${id}`);
  }



  
  reorderSubCategories(orderedIds: string[]) {
    return this.http.patch(
      `${this.baseUrl}/sub-categories/reorder`,
      { orderedIds }
    );
  }
}
