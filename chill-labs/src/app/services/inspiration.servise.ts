import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InspirationService {

  private baseUrl =  `${environment.API_URL}`;

  constructor(private http: HttpClient) { }

getInspirationList( page: number, limit: number) {
  return this.http.get(
    `${this.baseUrl}/inspiration?page=${page}&limit=${limit}`
  );
}

addInspiration( payload: any) {
  return this.http.post(
    `${this.baseUrl}/inspiration`,
    payload
  );
}
getInspirationById( InspirationId: string) {
  return this.http.get(
    `${this.baseUrl}/inspiration/${InspirationId}`
  );
}

updateInspiration( InspirationId: string, payload: any) {
  return this.http.put(
    `${this.baseUrl}/inspiration/${InspirationId}`,
    payload
  );  
} 
toggleDeleteInspiration( InspirationId: string) {
  return this.http.delete(
    `${this.baseUrl}/inspiration/${InspirationId}` );
}





}
