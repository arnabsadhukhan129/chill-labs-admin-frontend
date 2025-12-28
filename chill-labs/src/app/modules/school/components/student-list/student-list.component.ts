import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {

  students: any[] = [];
  page = 1;
  limit = 10;
  totalRecords = 0;
  search = '';

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadStudentList();
  }

  loadStudentList() {
    this.studentService.getStudentList(this.page, this.limit , this.search).subscribe({
      next: (res: any) => {
        this.students = res.data || [];
        if (res.pagination) {
          this.page = res.pagination.currentPage;
          this.limit = res.pagination.limit;
          this.totalRecords = res.pagination.totalRecords;
        }
      },
      error: (err) => console.error("API Error:", err)
    });
  }
 onSearch() {
    this.page = 1; // ✅ reset to first page
    this.loadStudentList();
  }
  get totalPages() {
    return Math.ceil(this.totalRecords / this.limit);
  }

  goToPage(p: number) {
    if (p >= 1 && p <= this.totalPages) {
      this.page = p;
      this.loadStudentList();
    }
  }

  createStudent() {
    this.router.navigate(['/dashboard/student/details', 'new'], { queryParams: { mode: 'create' } });
  }

  viewStudent(id: string) {
    this.router.navigate(['/dashboard/student/details', id], { queryParams: { mode: 'view' } });
  }

  editStudent(id: string) {
    this.router.navigate(['/dashboard/student/details', id], { queryParams: { mode: 'edit' } });
  }

  deleteStudent(id: string) {
    if (confirm("Are you sure you want to delete this student?")) {
      this.studentService.deleteSchool(id).subscribe({
        next: () => this.loadStudentList(),
        error: (err) => console.error("Delete Error:", err)
      });
    }
  }

}
