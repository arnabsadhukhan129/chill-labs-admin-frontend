import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CategoriesService } from '../../../../services/categories.servise';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  categories: any[] = [];
  page = 1;
  limit = 10;
  totalRecords = 0;
  search = '';
  loading = false;

  constructor(
    private categoryService: CategoriesService,
    private router: Router,
    private toastr: ToastrService

  ) { }

  ngOnInit(): void {
    // this.toastr.success('Toast is working 🚀');
    this.loadCategories();
  }

  loadCategories() {
     this.loading = true;
    this.categoryService.getCategoryList(this.page, this.limit, this.search).subscribe({
      next: (res: any) => {
        this.categories = res.data || [];
        this.page = res.pagination.currentPage;
        this.limit = res.pagination.limit;
        this.totalRecords = res.pagination.totalRecords;
        this.loading = false;
      },
      error: (err) => {
        this.toastr.error(err.error?.message || 'Failed to load categories');
        this.loading = false;
      }
    });
  }

  onSearch() {
    this.page = 1;
    this.loadCategories();
  }

  get totalPages() {
    return Math.ceil(this.totalRecords / this.limit);
  }

  goToPage(p: number) {
    if (p >= 1 && p <= this.totalPages) {
      this.page = p;
      this.loadCategories();
    }
  }

  viewCategory(id: string) {
    this.router.navigate(['/dashboard/categories/details', id], { queryParams: { mode: 'view' } });
  }

  editCategory(id: string) {
    this.router.navigate(['/dashboard/categories/details', id], { queryParams: { mode: 'edit' } });
  }

  createCategory() {
    this.router.navigate(['/dashboard/categories/details', 'new'], { queryParams: { mode: 'create' } });
  }


  deleteCategory(id: string) {
    if (confirm('Do you want to delete this category?')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.toastr.success('Category deleted successfully');

          // ⏳ allow toastr to render
          setTimeout(() => {
            this.loadCategories();
          }, 300);
        },
        error: () => {
          this.toastr.error('Failed to delete category');
        }
      });
    }
  }
}
