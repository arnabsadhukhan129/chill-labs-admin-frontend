import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ClassesService {

  private baseUrl = `${environment.API_URL}`;

  constructor(private http: HttpClient) { }

  getClassList(page: number, limit: number , search: string) {
    return this.http.get(`${this.baseUrl}/school-admin/class/list?page=${page}&limit=${limit}&search=${search}`);
  }

  createClass(data: any) {
    return this.http.post(`${this.baseUrl}/school-admin/class/create`, data);
  }

  updateClass(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  deleteClass(id: string) {
    return this.http.delete(`${this.baseUrl}/school-admin/class/${id}`);
  }
  getClassById(id: string) {
  return this.http.get(`${this.baseUrl}/school-by-id/${id}`);
}
}
