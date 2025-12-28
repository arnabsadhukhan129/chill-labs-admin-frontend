import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SubCategoriesService } from '../../../../services/sub-categories.servise';
import { UploadService } from '../../../../services/upload.servise';
import { CategoriesService } from '../../../../services/categories.servise';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {

  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  form!: FormGroup;
  mode: 'create' | 'edit' | 'view' = 'create';
  id: string | null = null;

  isUploading: boolean = false;   // ✅ MISSING IN YOUR CODE (ADDED)
 categories: any[] = [];
  isLoadingCategories = false;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private subCategoryService: SubCategoriesService,
    private uploadService: UploadService,
      private categoriesService: CategoriesService,
       private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.mode = (this.route.snapshot.queryParamMap.get('mode') as any) || 'create';
    this.id = this.route.snapshot.paramMap.get('id');

    this.createForm();
     this.loadCategories();
    if (this.mode !== 'create' && this.id) {
      this.loadData();
    }
  }


  loadCategories(): void {
    this.isLoadingCategories = true;
    this.categoriesService.getCategoryList(1, 100, '').subscribe({
      next: (res: any) => {
        // Adjust based on your API response
        this.categories = res.data || res;
        this.isLoadingCategories = false;
      },
      error: (err) => {
        console.error('Category load failed', err);
        this.isLoadingCategories = false;
      }
    });
  }
  createForm(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      image: ['', Validators.required],
      categoryId: ['', Validators.required],
  content_type: ['', Validators.required],
 description: ['']    });
  }

  loadData(): void {
    this.subCategoryService.getSubCategoryById(this.id!).subscribe({
      next: (res: any) => {
        const data = res.data;
        this.form.patchValue({
          name: data.name,
          image: data.image,
          categoryId: data.categoryId,
          content_type: data.content_type,
          description: data.description
        });
      },
      error: (err) => console.error('Load Error:', err)
    });
  }

  triggerUpload(): void {
    this.fileInput.nativeElement.click();
  }

  // ✅ WORKING FILE UPLOAD FUNCTION
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    this.isUploading = true;

    this.uploadService.uploadFile(file).subscribe({
      next: (res: any) => {
        /*
          Expected API Response:
          {
            success: true,
            message: "Files uploaded successfully",
            uploadedFiles: ["https://...png"]
          }
        */
        if (res?.success && res?.uploadedFiles?.length > 0) {
          this.form.patchValue({
            image: res.uploadedFiles[0]
          });
        }
        this.isUploading = false;
      },
      error: (err) => {
        console.error('Upload failed:', err);
        this.isUploading = false;
      }
    });
  }

  submitForm(): void {
  if (this.form.invalid) {
    this.toastr.warning('Please fill all required fields');
    return;
  }

  const payload = this.form.value;

  if (this.mode === 'create') {
    this.subCategoryService.createSubCategory(payload).subscribe({
      next: (res: any) => {
        this.toastr.success(res?.message || 'Sub category created successfully');
        this.goBack();
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to create sub category';
        this.toastr.error(msg);
      }
    });
  } else {
    this.subCategoryService.updateSubCategory(this.id!, payload).subscribe({
      next: (res: any) => {
        this.toastr.success(res?.message || 'Sub category updated successfully');
        this.goBack();
      },
      error: (err) => {
        const msg = err?.error?.message || 'Failed to update sub category';
        this.toastr.error(msg);
      }
    });
  }
}


  goBack(): void {
    this.router.navigate(['/dashboard/sub-categories']);
  }
}
