
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InspirationService } from '../../../../services/inspiration.servise';
import { UploadService } from '../../../../services/upload.servise';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-inspiration-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {

  inspirationId!: string | null;
  form!: FormGroup;

  mode: 'view' | 'edit' | 'create' = 'create';
  loading = false;
  isUploading = false;


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private inspirationService: InspirationService,
    private uploadService: UploadService,
    private toastr: ToastrService
  ) { }

  /* ------------------------------ INIT ------------------------------ */

  ngOnInit(): void {
    this.inspirationId = this.route.snapshot.paramMap.get('id');

    this.route.queryParams.subscribe(params => {
      this.mode = params['mode'] || (this.inspirationId ? 'view' : 'create');
    });

    this.createForm();

    if (this.inspirationId) {
      this.loadInspiration();
    }

    if (this.mode === 'view') {
      this.form.disable();
    }
  }

  /* ------------------------------ FORM ------------------------------ */

  createForm(): void {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      videoUrl: ['', Validators.required],
      isActive: [true]
    });
  }

  /* ------------------------------ LOAD ------------------------------ */

  loadInspiration(): void {
    this.loading = true;

    this.inspirationService.getInspirationById(this.inspirationId!).subscribe({
      next: (res: any) => {
        const data = res.data;

        this.form.patchValue({
          title: data.title,
          description: data.description,
          videoUrl: data.videoUrl,
          isActive: data.isActive
        });

        this.loading = false;
      },
      error: err => {
        console.error('Load failed', err);
        this.loading = false;
      }
    });
  }

  /* ------------------------------ UPLOAD ------------------------------ */

  onVideoSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    this.isUploading = true;

    this.uploadService.uploadFile(file).subscribe({
      next: (res: any) => {
        if (res.success && res.uploadedFiles?.length) {
          this.form.patchValue({
            videoUrl: res.uploadedFiles[0]
          });
        }
        this.isUploading = false;
      },
      error: () => (this.isUploading = false)
    });
  }

  /* ------------------------------ SAVE ------------------------------ */

  save(): void {
    if (this.form.invalid || this.mode === 'view') return;

    const payload = this.form.value;

    if (this.mode === 'edit' && this.inspirationId) {
      this.inspirationService
        .updateInspiration(this.inspirationId, payload)
        .subscribe({
          next: () => this.goBack(),
          error: err => console.error(err)
        });
    } else {
      this.inspirationService
        .addInspiration(payload)
        .subscribe({
          next: () => this.goBack(),

          error: err => this.toastr.error(err?.error?.message || 'Failed to add inspiration')
        });
    }
  }

  /* ------------------------------ NAV ------------------------------ */

  goBack(): void {
    this.router.navigate(['/dashboard/inspiration']);
  }
}
