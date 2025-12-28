import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {

  private baseUrl = `${environment.API_URL}/school-admin/teacher`;
  private authUrl = `${environment.API_URL}`;

  constructor(private http: HttpClient) {}

  // Get Teacher List
 getTeachers(page = 1, limit = 10, search = '') {
  let url = `${this.baseUrl}/list?page=${page}&limit=${limit}${search ? `&search=${search}` : ''}`;
  return this.http.get(url);
}


  // Get Teacher By ID
  getTeacherById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  // Create Teacher
  createTeacher(data: any): Observable<any> {
    return this.http.post(`${this.authUrl}/login/signup`, data);
  }

  // Update Teacher
  updateTeacher(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data);
  }

  // Delete Teacher
  deleteTeacher(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  // Role Selection / Code Verification
  codeVerification(data: any): Observable<any> {
    return this.http.post(`${this.authUrl}/auth/select-role`, data);
  }
}
