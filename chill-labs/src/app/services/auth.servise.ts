
import { environment } from '../../environments/environment';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'SUPER_ADMIN' | 'HR_MANAGER' | 'SCHOOL_ADMIN';
  token: string;
  tokenExpiry?: number; // Unix timestamp when token expires
  schoolCode?: string;
  companyCode?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  private adminLoginUrl = `${environment.API_URL}/admin/login`;
  private hrLoginUrl = `${environment.API_URL}/admin/login`;//`${environment.API_URL}/auth/login/hr`;
  private schoolAdminLoginUrl = `${environment.API_URL}/admin/login`; //`${environment.API_URL}/auth/login/school-admin`;

  constructor(private http: HttpClient) {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  login(email: string, password: string, role: string) {
    let url = '';

    switch (role) {
      case 'SUPER_ADMIN':
        url = this.adminLoginUrl;
        break;
      case 'HR_MANAGER':
        url = this.hrLoginUrl;
        break;
      case 'SCHOOL_ADMIN':
        url = this.schoolAdminLoginUrl;
        break;
    }

    return this.http.post<any>(url, { email, password });
  }


  setLoginData(response: any) {
    const user = response.admin ?? response.user;

    // Calculate token expiry (assuming JWT token expiry info is in response or using default)
    const tokenExpiry = response.tokenExpiry ||
      (response.token ? this.calculateTokenExpiry(response.token) : null);

    const loggedInUser: User = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: response.token,
      tokenExpiry: tokenExpiry,
      schoolCode: user.schoolCode,
      companyCode: user.companyCode
    };

    localStorage.setItem('currentUser', JSON.stringify(loggedInUser));
    this.currentUserSubject.next(loggedInUser);
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  isAuthenticated(): boolean {
    return !!this.currentUserValue?.token && !this.isTokenExpired();
  }

  isTokenExpired(): boolean {
    const currentUser = this.currentUserValue;
    if (!currentUser?.tokenExpiry) {
      // If no expiry info, assume token is valid (or try to decode JWT)
      return this.isTokenExpiredFromJWT(currentUser?.token);
    }
    return Date.now() >= currentUser.tokenExpiry;
  }

  private isTokenExpiredFromJWT(token: string | undefined): boolean {
    if (!token) return true;

    try {
      // Basic JWT decode to check expiry
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiryTime = payload.exp * 1000; // Convert to milliseconds
      return Date.now() >= expiryTime;
    } catch (error) {
      // If we can't decode the token, assume it's expired
      console.warn('Could not decode JWT token for expiry check:', error);
      return true;
    }
  }

  private calculateTokenExpiry(token: string): number | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000; // Convert to milliseconds
    } catch (error) {
      console.warn('Could not decode JWT token for expiry calculation:', error);
      return null;
    }
  }

  getTokenRemainingTime(): number {
    const currentUser = this.currentUserValue;
    if (!currentUser?.tokenExpiry) return 0;

    const remaining = currentUser.tokenExpiry - Date.now();
    return Math.max(0, remaining);
  }
}
