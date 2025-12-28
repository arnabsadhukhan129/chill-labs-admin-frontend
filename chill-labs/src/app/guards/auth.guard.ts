
import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.servise';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const currentUser = this.authService.currentUserValue;

    if (!currentUser) {
      // No user logged in, redirect to login
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
      return false;
    }

    // Check if token is expired
    if (this.authService.isTokenExpired()) {
      console.warn('Token expired. Logging out user.');
      this.authService.logout();

      // Redirect to login with return URL
      this.router.navigate(['/login'], { queryParams: { returnUrl: state.url, expired: true } });
      return false;
    }

    // Check role-based access
    const allowedRoles = route.data['roles'] as Array<string>;
    if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
      this.router.navigate(['/unauthorized']);
      return false;
    }

    return true;
  }
}
