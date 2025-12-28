import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { InspirationService } from '../../../../services/inspiration.servise';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  inspirations: any[] = [];

  page = 1;
  limit = 10;
  totalPages = 1;
  totalRecords = 0;
  loading = false;

  // Preview modal
  showPreviewModal = false;
  selectedItem: any = null;

  constructor(
    private inspirationService: InspirationService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadInspirations();
  }

  // ================================
  // LOAD LIST
  // ================================
 loadInspirations(): void {
  this.loading = true;

  this.inspirationService.getInspirationList(this.page, this.limit).subscribe({
    next: (res: any) => {
      this.inspirations = res.data || [];
      this.loading = false;
    },
    error: (err) => {
      const msg = err?.error?.message || 'Failed to load inspirations';
      this.toastr.error(msg);
      this.loading = false;
    }
  });
}


  // ================================
  // PAGINATION
  // ================================
  goToPage(pageNumber: number): void {
    if (pageNumber < 1 || pageNumber > this.totalPages) return;
    this.page = pageNumber;
    this.loadInspirations();
  }

  // ================================
  // ACTIONS
  // ================================
createInspiration(): void {
  this.router.navigate(['/dashboard/inspiration/create']);
}

viewInspiration(id: string): void {
  this.router.navigate(['/dashboard/inspiration/details', id], {
    queryParams: { mode: 'view' }
  });
}

editInspiration(id: string): void {
  this.router.navigate(['/dashboard/inspiration/details', id], {
    queryParams: { mode: 'edit' }
  });
}


  deleteInspiration(id: string): void {
  if (!confirm('Are you sure you want to delete this inspiration?')) return;

  this.inspirationService.toggleDeleteInspiration(id).subscribe({
    next: (res: any) => {
      // ✅ dynamic success message
      this.toastr.success(res?.message || 'Inspiration deleted successfully');
      this.loadInspirations();
    },
    error: (err) => {
      const msg = err?.error?.message || 'Failed to delete inspiration';
      this.toastr.error(msg);
    }
  });
}


  // ================================
  // PREVIEW MODAL
  // ================================
  openPreview(item: any): void {
    this.selectedItem = item;
    this.showPreviewModal = true;
  }

  closePreview(): void {
    this.selectedItem = null;
    this.showPreviewModal = false;
  }
}
