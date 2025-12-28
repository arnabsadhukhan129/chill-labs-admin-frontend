// src/app/services/admin.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private adminBase = `${environment.API_URL}/school-admin/admin`;
  private baseUrl = `${environment.API_URL}`; 

  constructor(private http: HttpClient) {}

  // Get Admin List (With Pagination)
  getAdmins(page: number = 1, limit: number = 10, search: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/schools/list-school-admin?page=${page}&limit=${limit}&search=${search}`);
  }

  // Get HR List (With Pagination)
  getHRs(page: number = 1, limit: number = 10, search: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/schools/list-hr-manager?page=${page}&limit=${limit}&search=${search}`);
  }

  // Get Admin By ID
  getAdminById(id: string): Observable<any> {
    return this.http.get(`${this.adminBase}/${id}`);
  }

  // Create Admin | HR
  createAdmin(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/schools/create-admin-hr`, data);
  }

  // Update Admin
  updateAdmin(id: string, data: any): Observable<any> {
    return this.http.put(`${this.adminBase}/${id}`, data);
  }

  // Delete School Admin
  deleteAdmin(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/schools/school-admin/${id}`);
  }

  // Delete HR
  deleteHR(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/schools/hr-manager/${id}`);
  }

  // Verify Code (Optional)
  verifyCode(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/select-role`, data);
  }
}
