import { Component } from '@angular/core';

@Component({
  selector: 'app-hr-manager',
  templateUrl: './hr-manager.component.html',
  styleUrls: ['./hr-manager.component.css']
})
export class HrManagerComponent {
  stats = {
    employees: 0,
    leaveRequests: 0,
    newApplications: 0
  };

  operations = [
    { title: 'Employee Management', action: 'Manage' },
    { title: 'Attendance Records', action: 'View' },
    { title: 'Payroll Processing', action: 'Process' }
  ];
}