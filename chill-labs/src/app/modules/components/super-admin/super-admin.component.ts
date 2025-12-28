import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-super-admin',
  templateUrl: './super-admin.component.html',
  styleUrls: ['./super-admin.component.css']
})
export class SuperAdminComponent {
  constructor(private router: Router) {}

  stats = {
    totalUsers: 0,
    schools: 0,
    activeSessions: 0
  };

  managementItems = [
    { title: 'Hr Managers', action: 'View', route: '/dashboard/hr' },
    { title: 'School Admins', action: 'View', route: '/dashboard/school-admin' },
    { title: 'Activity Logs', action: 'View', route: '/dashboard/activity-log' }
  ];

  navigate(route: string) {
    this.router.navigate([route]);
  }
}
