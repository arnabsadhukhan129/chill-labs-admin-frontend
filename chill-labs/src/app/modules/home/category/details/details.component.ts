import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoriesService } from '../../../../services/categories.servise';
import { UploadService } from '../../../../services/upload.servise';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {

  id: string | null = null;
  mode: 'view' | 'edit' | 'create' = 'create';

  form = {
    name: '',
    image: ''
  };

  isUploading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoriesService,
    private uploadService: UploadService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');

    this.route.queryParams.subscribe(params => {
      this.mode = params['mode'] || 'view';
    });

    if (this.id && this.id !== 'new') {
      this.loadCategory();
    }
  }

  loadCategory() {
    this.categoryService.getCategoryById(this.id!).subscribe({
      next: (res: any) => {
        this.form.name = res.data.name;
        this.form.image = res.data.image;
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to load category';
      this.toastr.error(msg);
      }
    });
  }

  // ✅ Upload Image using your API
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    this.isUploading = true;

    this.uploadService.uploadFile(file).subscribe({
      next: (res: any) => {
        /*
          API Response:
          {
            success: true,
            message: "Files uploaded successfully",
            uploadedFiles: ["https://...png"]
          }
        */
        if (res.success && res.uploadedFiles?.length > 0) {
          this.form.image = res.uploadedFiles[0];  // ✅ S3 URL
        }
        this.isUploading = false;
      },
      error: (err) => {
        console.error('Upload failed:', err);
        this.isUploading = false;
      }
    });
  }

 save() {
  if (!this.form.name || !this.form.image) {
    this.toastr.warning('Please fill all required fields');
    return;
  }

  if (this.mode === 'edit') {
    this.categoryService.updateCategory(this.id!, this.form).subscribe({
      next: (res: any) => {
        this.toastr.success(res?.message || 'Category updated successfully');
        this.goBack();
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to update category';
        this.toastr.error(msg);
      }
    });
  } else {
    this.categoryService.createCategory(this.form).subscribe({
      next: (res: any) => {
        this.toastr.success(res?.message || 'Category created successfully');
        this.goBack();
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to create category';
        this.toastr.error(msg);
      }
    });
  }
}


  goBack() {
    this.router.navigate(['/dashboard/categories']);
  }
}
