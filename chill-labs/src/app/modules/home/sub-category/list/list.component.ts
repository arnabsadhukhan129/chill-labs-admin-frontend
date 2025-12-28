import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SubCategoriesService } from '../../../../services/sub-categories.servise';
import { ToastrService } from 'ngx-toastr';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  subCategories: any[] = [];
  page = 1;
  limit = 10;
  totalRecords = 0;
  search = '';
    loading = false;

  constructor(
    private subCategoryService: SubCategoriesService,
    private router: Router,
    private toastr: ToastrService
    
  ) {}

  ngOnInit(): void {
    this.loadSubCategories();
  }

  loadSubCategories() {
    this.subCategoryService.getSubCategoryList(this.page, this.limit, this.search).subscribe({
      next: (res: any) => {
        this.subCategories = res.data || [];
        this.page = res.pagination.currentPage;
        this.limit = res.pagination.limit;
        this.totalRecords = res.pagination.totalRecords;
        this.loading = false;
      },
      error: (err) => {
        console.error('API Error:', err);
        this.toastr.error(err.error?.message || 'Failed to load sub categories');
        this.loading = false;
      }
    });
  }

  onSearch() {
    this.page = 1;
    this.loadSubCategories();
  }

  get totalPages() {
    return Math.ceil(this.totalRecords / this.limit);
  }

  goToPage(p: number) {
    if (p >= 1 && p <= this.totalPages) {
      this.page = p;
      this.loadSubCategories();
    }
  }

  viewSubCategory(id: string) {
    this.router.navigate(['/dashboard/sub-categories/details', id], { queryParams: { mode: 'view' } });
  }

  editSubCategory(id: string) {
    this.router.navigate(['/dashboard/sub-categories/details', id], { queryParams: { mode: 'edit' } });
  }

  createSubCategory() {
    this.router.navigate(['/dashboard/sub-categories/details', 'new'], { queryParams: { mode: 'create' } });
  }

deleteSubCategory(id: string) {
  if (confirm('Do you want to delete this sub category?')) {
    this.subCategoryService.deleteSubCategory(id).subscribe({
      next: (res: any) => {
        // ✅ use API message if available
        const message = res?.message || 'Sub category deleted successfully';

        this.toastr.success(message);

        setTimeout(() => {
          this.loadSubCategories();
        }, 300);
      },
      error: (err) => {
        // ✅ dynamic error message
        const errorMsg =
          err?.error?.message || err?.message || 'Failed to delete sub category';

        this.toastr.error(errorMsg);
      }
    });
  }
}

  manageContent(id: string) {
  this.router.navigate(['/dashboard/content/list', id]);
}

  drop(event: CdkDragDrop<any[]>) {

    if (event.previousIndex === event.currentIndex) {
      return;
    }

    /* 1️⃣ Update UI instantly */
    moveItemInArray(
      this.subCategories,
      event.previousIndex,
      event.currentIndex
    );

    /* 2️⃣ Send updated order to backend */
    const orderedIds = this.subCategories.map(sc => sc._id);

    this.subCategoryService.reorderSubCategories(orderedIds).subscribe({
      next: () => {
        this.toastr.success('Sub categories reordered successfully');
      },
      error: (err) => {
        this.toastr.error('Reorder failed, reverting changes');

        /* 3️⃣ Rollback UI on failure */
        moveItemInArray(
          this.subCategories,
          event.currentIndex,
          event.previousIndex
        );
      }
    });
  }


}
