
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ContentService } from 'src/app/services/content.servise';
import { CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { SubCategoriesService } from '../../../../services/sub-categories.servise';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  subCategoryId!: string;
  contents: any[] = [];
  page = 1;
  limit = 10;
  totalRecords = 0;
  subCategoryName: string = 'Sub Category';
  contentType: string = 'Video';
  safeBookUrl: SafeResourceUrl | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private contentService: ContentService,
    private subCategoriesService: SubCategoriesService,
    private sanitizer: DomSanitizer,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.subCategoryId = this.route.snapshot.paramMap.get('id')!;
    this.loadContents();
    this.getSubCategoryName();
  }

  goToSubCategories() {
    this.router.navigate(['/dashboard/sub-categories']);
  }

  getSubCategoryName() {
    // Optional: if backend supports this
    this.subCategoriesService.getSubCategoryById(this.subCategoryId).subscribe({
      next: (res: any) => {
        this.subCategoryName = res.data?.name || 'Sub Category';
        this.contentType = res.data?.content_type || 'video';
        // console.log(this.contentType,"CONTENT")
      }
    });
  }

  loadContents() {
    this.contentService
      .getContentList(this.subCategoryId, this.page, this.limit)
      .subscribe({
        next: (res: any) => {
          this.contents = res.data || [];
          this.totalRecords = res.total;
        },
        error: (err) => {
          console.error('API Error:', err);
        }
      });
  }

  get totalPages() {
    return Math.ceil(this.totalRecords / this.limit);
  }

  goToPage(p: number) {
    if (p >= 1 && p <= this.totalPages) {
      this.page = p;
      this.loadContents();
    }
  }

  createContent() {
    this.router.navigate([
      '/dashboard/content/create',
      this.subCategoryId
    ]);
  }

  viewContent(contentId: string) {
    this.router.navigate([
      '/dashboard/content/details',
      this.subCategoryId,
      'content',
      contentId
    ], { queryParams: { mode: 'view' } });
  }

  editContent(contentId: string) {
    this.router.navigate(
      [
        '/dashboard/content/details',
        this.subCategoryId,
        'content',
        contentId
      ],
      { queryParams: { mode: 'edit' } }
    );
  }

  deleteContent(id: string) {
    if (!confirm('Do you want to delete/restore this content?')) return;


    this.contentService.toggleDeleteContent(this.subCategoryId, id).subscribe({
      next: (res: any) => {
        this.toastr.success(res.message || 'Status updated successfully');
        this.loadContents();
      },
      error: (err) => {
        console.error('Toggle failed', err);
        this.toastr.error('Failed to update status');
      }
    });
  }

  drop(event: CdkDragDrop<any[]>) {

    // Prevent unnecessary API calls
    if (event.previousIndex === event.currentIndex) {
      return;
    }

    moveItemInArray(this.contents, event.previousIndex, event.currentIndex);

    const orderedIds = this.contents.map(c => c._id);


    // Calculate the start index based on current page
    const startIndex = (this.page - 1) * this.limit;

    this.contentService.reorderContents(
      this.subCategoryId,
      orderedIds,
      startIndex  // ✅ Pass the start index
    ).subscribe({
      next: (res) => {
        console.log('Contents reordered successfully');
      },
      error: (err) => {
        console.error('Reorder failed', err);
        // Revert the order on error
        this.loadContents();
      }
    });
  }

  selectedContent: any = null;
  showPreviewModal = false;

  openPreview(item: any) {
    this.selectedContent = item;
    this.showPreviewModal = true;

    if (this.contentType === 'book') {
      this.safeBookUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        item.url
      );
    }
  }

  closePreview() {
    this.showPreviewModal = false;
    this.selectedContent = null;
    this.safeBookUrl = null;
  }
}

