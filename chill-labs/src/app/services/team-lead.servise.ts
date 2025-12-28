import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TeamLeadService {

  private baseUrl =  `${environment.API_URL}`;

  constructor(private http: HttpClient) { }

  getTeamLeadList(page: number, limit: number , search: string) {
    return this.http.get(`${this.baseUrl}/hr/team-lead?page=${page}&limit=${limit}&search=${search}`);
  }
  
    createTeamLead(data: any) {
      return this.http.post(`${this.baseUrl}/auth/select-role`, data);
    }
 
//   updateCompany(id: string, data: any) {
//     return this.http.put(`${this.baseUrl}/${id}`, data);
//   }

  deleteTeamLead(id: string) {
    return this.http.delete(`${this.baseUrl}/hr/team-lead/${id}`);
  }

//   getCompanyById(id: string) {
//     return this.http.get(`${this.baseUrl}/by-id/${id}`);
//   }




}
