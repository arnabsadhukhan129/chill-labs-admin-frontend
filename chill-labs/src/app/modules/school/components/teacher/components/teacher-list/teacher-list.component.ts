import { Component, OnInit } from '@angular/core';
import { TeacherService } from '../../services/teacher.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teacher-list',
  templateUrl: './teacher-list.component.html'
})
export class TeacherListComponent implements OnInit {

  teachers: any[] = [];
  totalRecords = 0;
  totalPages = 1;
  page = 1;
  limit = 10;
   search = '';

  constructor(private teacherService: TeacherService, private router: Router) {}

  ngOnInit(): void {
    this.loadTeachers();
  }

  loadTeachers() {
    this.teacherService.getTeachers(this.page, this.limit, this.search).subscribe((res: any) => {
      this.teachers = res.data;
      this.totalRecords = res.pagination.totalRecords;
      this.totalPages = res.pagination.totalPages;
    });
  }
  onSearch() {
    this.page = 1; // ✅ reset to first page
    this.loadTeachers();
  }

  goToPage(page: number) {
    this.page = page;
    this.loadTeachers();
  }

  createTeacher() {
    this.router.navigate(['/dashboard/teachers/details', 'new'], { queryParams: { mode: 'create' } });
  }

  viewTeacher(id: string) {
    this.router.navigate(['/dashboard/teachers/details', id], { queryParams: { mode: 'view' } });
  }

  editTeacher(id: string) {
    this.router.navigate(['/dashboard/teachers/details', id], { queryParams: { mode: 'edit' } });
  }

  deleteTeacher(id: string) {
    if (confirm('Are you sure?')) {
      this.teacherService.deleteTeacher(id).subscribe(() => this.loadTeachers());
    }
  }

}
