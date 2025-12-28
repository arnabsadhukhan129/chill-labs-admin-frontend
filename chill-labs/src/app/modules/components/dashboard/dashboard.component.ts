import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { AuthService, User } from '../../../services/auth.servise';
import { NgIf, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  imports: [RouterOutlet, RouterLink, NgIf,TitleCasePipe],
  standalone: true
})
export class DashboardComponent implements OnInit {

  currentUser: User | null = null;
  sidebarOpen: boolean = true;
  schoolMenuOpen: boolean = false; 
  companyMenuOpen: boolean = false;
  homeMenuOpen: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
      // console.log('Current User:', this.currentUser);
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

   getFormattedRole(): string {
    if (!this.currentUser?.role) return '';
    return this.currentUser.role.replace(/_/g, ' ');
  }
}
