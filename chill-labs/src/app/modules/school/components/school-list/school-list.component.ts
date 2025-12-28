import { SchoolService } from '../../services/school.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-school-list',
  templateUrl: './school-list.component.html',
  styleUrls: ['./school-list.component.css']
})
export class SchoolListComponent implements OnInit {

  schools: any[] = [];
  page = 1;
  limit = 10;
  totalRecords = 0;
  search = '';

  constructor(
    private SchoolService: SchoolService,
    private router: Router

  ) { }

  ngOnInit(): void {
    this.loadSchoolList();
  }

  loadSchoolList() {
    this.SchoolService.getSchoolList(this.page, this.limit, this.search)
      .subscribe({
        next: (res: any) => {
          this.schools = res.data || [];
          this.page = res.pagination.currentPage;
          this.limit = res.pagination.limit;
          this.totalRecords = res.pagination.totalRecords;
        },
        error: (err) => {
          console.error("API Error:", err);
        }
      });
  }


onSearch() {
  this.page = 1;
  this.loadSchoolList();
}

  get totalPages() {
    return Math.ceil(this.totalRecords / this.limit);
  }

  goToPage(p: number) {
    if (p >= 1 && p <= this.totalPages) {
      this.page = p;
      this.loadSchoolList();
    }
  }
  viewSchool(id: string) {
    this.router.navigate(['/dashboard/schools/details', id], { queryParams: { mode: 'view' } });
  }

  editSchool(id: string) {
    this.router.navigate(['/dashboard/schools/details', id], { queryParams: { mode: 'edit' } });
  }

  createSchool() {
    this.router.navigate(['/dashboard/schools/details', 'new'], { queryParams: { mode: 'create' } });
  }


  deleteSchool(id: string) {
    if (confirm("Do you want to delete this school?")) {
      this.SchoolService.deleteSchool(id).subscribe(() => {
        this.loadSchoolList();
      });
    }
  }

}
