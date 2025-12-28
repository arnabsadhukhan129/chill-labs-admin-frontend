import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../../services/admin.servise';
import { Router } from '@angular/router';

@Component({
  selector: 'app-hr-list',
  templateUrl: './hr-list.component.html',
  styleUrls: ['./hr-list.component.css']
})
export class HrListComponent implements OnInit {

  hrList: any[] = [];
  page = 1;
  limit = 10;
  totalPages = 1;
  totalRecords = 0;
  search = '';

  constructor(
    private adminService: AdminService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadHRs();
  }

  loadHRs() {
  this.adminService.getHRs(this.page, this.limit, this.search).subscribe({
    next: (res: any) => {

      const data = res?.data || res?.result || res?.items || [];

      // Support different backend paginated response structures
      this.hrList = data.docs || data || [];

      this.totalRecords =
        res?.pagination?.total ||
        data?.totalDocs ||
        res?.total ||
        this.hrList.length;

      this.totalPages = Math.ceil(this.totalRecords / this.limit);
    },
    error: (err) => {
      console.error("Error loading HR list:", err);
    }
  });
}

  onSearch() {
    this.page = 1;
    this.loadHRs();
  }

  goToPage(newPage: number) {
    this.page = newPage;
    this.loadHRs();
  }

  createHR() {
    this.router.navigate(['/dashboard/hr/create']);
  }

  viewHR(id: string) {
    this.router.navigate(['/dashboard/hr/view', id]);
  }

  editHR(id: string) {
    this.router.navigate(['/dashboard/hr/edit', id]);
  }

  deleteHR(id: string) {
    if (!confirm("Are you sure?")) return;
    this.adminService.deleteHR(id).subscribe(() => this.loadHRs());
  }
}
