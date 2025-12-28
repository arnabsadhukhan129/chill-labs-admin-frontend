
import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../../../services/admin.servise';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-admin-list',
  templateUrl: './admin-list.component.html',
  styleUrls: ['./admin-list.component.css']
})
export class AdminListComponent implements OnInit {
  adminList: any[] = [];
  page = 1;
  limit = 10;
  totalPages = 1;
  totalRecords = 0;
  search = '';


  constructor(private adminService: AdminService
    , private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit() {
    this.loadAdmins();
  }

  loadAdmins() {
    this.adminService.getAdmins(this.page, this.limit, this.search).subscribe((res: any) => {
      this.adminList = res.data;
      this.totalRecords = res.pagination.total;
      this.totalPages = res.pagination.totalPages;
    });
  }
  onSearch() {
    this.page = 1;
    this.loadAdmins();
  }

  goToPage(pageNumber: number) {
    this.page = pageNumber;
    this.loadAdmins();
  }

  createAdmin() {
    this.router.navigate(['/dashboard/school-admin/create']);
  }

  viewAdmin(id: string) { }
  editAdmin(id: string) { }
  deleteAdmin(id: string) {
    if (!confirm('Are you sure you want to delete this admin?')) return;

    this.adminService.deleteAdmin(id).subscribe({
      next: () => {
        // if last record on page is deleted, go back one page
        if (this.adminList.length === 1 && this.page > 1) {
          this.page--;
        }
        this.loadAdmins();
      },

      error: (err) => {
        console.error(err);
        this.toastr.error(err.error?.message || 'Failed to delete admin');
      }
    });
  }
}

