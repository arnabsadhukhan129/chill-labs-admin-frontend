import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CompanyService } from '../../../../services/company.servise';

@Component({
  selector: 'app-company-list',
  templateUrl: './company-list.component.html',
  styleUrls: ['./company-list.component.css']
})
export class CompanyListComponent implements OnInit {

  companies: any[] = [];
  page = 1;
  limit = 10;
  totalRecords = 0;
  search = '';

  constructor(
    private companyService: CompanyService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCompanyList();
  }

  loadCompanyList() {
    this.companyService.getCompanyList(this.page, this.limit , this.search).subscribe({
      next: (res: any) => {
        this.companies = res.data || [];
        this.page = res.pagination.currentPage;
        this.limit = res.pagination.limit;
        this.totalRecords = res.pagination.totalRecords;
      },
      error: (err) => console.error("API Error:", err)
    });
  }
 onSearch() {
    this.page = 1; // ✅ reset to first page
    this.loadCompanyList();
  }
  get totalPages() {
    return Math.ceil(this.totalRecords / this.limit);
  }

  goToPage(p: number) {
    if (p >= 1 && p <= this.totalPages) {
      this.page = p;
      this.loadCompanyList();
    }
  }

  viewCompany(id: string) {
    this.router.navigate(['/dashboard/company/details', id], { queryParams: { mode: 'view' } });
  }

  editCompany(id: string) {
    this.router.navigate(['/dashboard/company/details', id], { queryParams: { mode: 'edit' } });
  }

  createCompany() {
    this.router.navigate(['/dashboard/company/details', 'new'], { queryParams: { mode: 'create' } });
  }

  deleteCompany(id: string) {
    if (confirm("Do you want to delete this company?")) {
      this.companyService.deleteCompany(id).subscribe(() => {
        this.loadCompanyList();
      });
    }
  }

}
