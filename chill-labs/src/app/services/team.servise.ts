import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TeamService {

  private baseUrl =  `${environment.API_URL}`;

  constructor(private http: HttpClient) { }

  getTeamList(page: number, limit: number , search: string) {
    return this.http.get(`${this.baseUrl}/hr/teams?page=${page}&limit=${limit}&search=${search}`);
  }

  createTeam(data: any) {
    return this.http.post(`${this.baseUrl}/hr/team/create`, data);
  }

  deleteTeam(id: string) {
    return this.http.delete(`${this.baseUrl}/hr/teams/${id}`);
  }

//   updateCompany(id: string, data: any) {
//     return this.http.put(`${this.baseUrl}/${id}`, data);
//   }

//   deleteCompany(id: string) {
//     return this.http.delete(`${this.baseUrl}/${id}`);
//   }

//   getCompanyById(id: string) {
//     return this.http.get(`${this.baseUrl}/by-id/${id}`);
//   }





getEmployeeList(page: number, limit: number) {
    return this.http.get(`${this.baseUrl}/hr/employees?page=${page}&limit=${limit}`);
  }

}
