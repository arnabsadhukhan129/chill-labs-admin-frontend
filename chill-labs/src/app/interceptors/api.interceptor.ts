

import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.servise';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {


  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const currentUser = this.authService.currentUserValue;

    if (currentUser && currentUser.token) {
      const clonedRequest = req.clone({
        setHeaders: {
          Authorization: `Bearer ${currentUser.token}`
        }
      });

      return next.handle(clonedRequest).pipe(
        catchError((error: HttpErrorResponse) => {
          // Handle 401 Unauthorized responses
          if (error.status === 401) {
            console.warn('Token expired or invalid. Logging out user.');
            this.authService.logout();


            // Show a user-friendly message
            this.toastr.warning('Your session has expired. Please log in again.');

            // Redirect to login page
            this.router.navigate(['/login']);
          }

          return throwError(() => error);
        })
      );
    }

    return next.handle(req);
  }
}
