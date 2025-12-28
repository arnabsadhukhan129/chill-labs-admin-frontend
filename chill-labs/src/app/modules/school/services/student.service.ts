import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private baseUrl = `${environment.API_URL}/school-admin/student`;

  constructor(private http: HttpClient) { }

  getStudentList(page: number, limit: number, search: string) {
    return this.http.get(`${this.baseUrl}/list?page=${page}&limit=${limit}&search=${search}`);
  }

  createStudent(data: any) {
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
