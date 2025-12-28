
import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../services/auth.servise';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  email = '';
  password = '';
  role = 'SUPER_ADMIN';
  errorMessage = '';
  showExpiredMessage = false;
  returnUrl = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    if (this.authService.isAuthenticated()) {
      this.redirectToDashboard();
    }
  }

  ngOnInit(): void {
    // Check if redirected due to expired token
    this.route.queryParams.subscribe(params => {
      if (params['expired']) {
        this.showExpiredMessage = true;
        this.errorMessage = 'Your session has expired. Please log in again.';
      }
      if (params['returnUrl']) {
        this.returnUrl = params['returnUrl'];
      }
    });
  }

  onSubmit(form: any): void {
    if (form.invalid) {
      this.errorMessage = "Please fill all required fields correctly.";
      form.control.markAllAsTouched();
      return;
    }

    this.authService.login(this.email, this.password, this.role)
      .subscribe({
        next: res => {
          this.authService.setLoginData(res);
          this.redirectToDashboard();
        },
        error: () => {
          this.errorMessage = 'Invalid credentials!';
        }
      });
  }



  private redirectToDashboard(): void {
    const user = this.authService.currentUserValue;

    if (!user?.role) {
      this.errorMessage = 'Unable to determine user role!';
      return;
    }

    // If there's a return URL, redirect there instead of dashboard
    if (this.returnUrl) {
      this.router.navigate([this.returnUrl]);
      return;
    }

    // Default role-based routing
    if (user.role === 'SUPER_ADMIN') {
      this.router.navigate(['/dashboard/SUPER_ADMIN']);
    }
    else if (user.role === 'HR_MANAGER') {
      this.router.navigate(['/dashboard/HR_MANAGER']);
    }
    else if (user.role === 'SCHOOL_ADMIN') {
      this.router.navigate(['/dashboard/SCHOOL_ADMIN']);
    }
    else {
      this.errorMessage = 'Unknown role detected!';
    }
  }

}
