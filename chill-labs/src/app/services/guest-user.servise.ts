import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GuestUserService {

  private baseUrl = `${environment.API_URL}/school-admin/guest`;

  constructor(private http: HttpClient) {}

  getGuestList(page: number, limit: number, search: string) {
    return this.http.get(`${this.baseUrl}/list?page=${page}&limit=${limit}&search=${search}`);
  }

  // If later needed:
  // createGuest(data: any) {
  //   return this.http.post(`${this.baseUrl}/create`, data);
  // }

  // updateGuest(id: string, data: any) {
  //   return this.http.put(`${this.baseUrl}/${id}`, data);
  // }

  deleteGuest(id: string) {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  // getGuestById(id: string) {
  //   return this.http.get(`${this.baseUrl}/by-id/${id}`);
  // }
}
