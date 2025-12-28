import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SchoolService {

  private baseUrl = `${environment.API_URL}/schools`;

  constructor(private http: HttpClient) { }

  getSchoolList(page: number, limit: number , search: string) {
    return this.http.get(`${this.baseUrl}?page=${page}&limit=${limit}&search=${search}`);
  }

  createSchool(data: any) {
    return this.http.post(`${this.baseUrl}/create`, data);
  }

  updateSchool(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  deleteSchool(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
  getSchoolById(id: string) {
  return this.http.get(`${this.baseUrl}/school-by-id/${id}`);
}
}
