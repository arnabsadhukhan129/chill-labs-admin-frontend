import { Component } from '@angular/core';

@Component({
  selector: 'app-school-admin',
  templateUrl: './school-admin.component.html',
  styleUrls: ['./school-admin.component.css']
})
export class SchoolAdminComponent {
  stats = {
    students: 0,
    teachers: 0,
    attendanceRate: 0
  };

  operations = [
    { title: 'Student Records', action: 'Access' },
    { title: 'Class Schedules', action: 'Manage' },
    { title: 'Exam Results', action: 'View' }
  ];
}