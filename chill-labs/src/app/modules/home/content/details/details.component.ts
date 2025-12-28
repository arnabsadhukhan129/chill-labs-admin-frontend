import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContentService } from '../../../../services/content.servise';
import { UploadService } from '../../../../services/upload.servise';
import { SubCategoriesService } from '../../../../services/sub-categories.servise';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {

  subCategoryId!: string;
  contentId!: string | null;

  form!: FormGroup;
  mode: 'view' | 'edit' | 'create' = 'create';

  loading = false;
  isUploading = false;
  
  currentContentType: 'video' | 'audio' | 'book' | null = null;
  safePdfUrl: SafeResourceUrl | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private contentService: ContentService,
    private uploadService: UploadService,
    private subCategoriesService: SubCategoriesService,
    private sanitizer: DomSanitizer
  ) {}

  /* -------------------------------- INIT -------------------------------- */

  ngOnInit(): void {
    this.subCategoryId = this.route.snapshot.paramMap.get('id')!;
    this.contentId = this.route.snapshot.paramMap.get('contentId');

    this.route.queryParams.subscribe(params => {
      this.mode = params['mode'] || (this.contentId ? 'view' : 'create');
    });

    this.createForm();
    this.loadSubCategoryType();

    if (this.contentId) {
      this.loadContent();
    }

    if (this.mode === 'view') {
      this.form.disable();
    }
  }

  /* ------------------------------- FORM ---------------------------------- */

  createForm(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      url: ['', Validators.required],
      time: [0, Validators.required],
      isFeatured: [false],
      tags: [''],
      image: [''],
      author: [''],
      chapter: [null],  // validators applied dynamically
      audiance: [[], Validators.required]
    });
  }

  audienceOptions = [
  { label: 'School', value: 'SCHOOL' },
  { label: 'Company', value: 'COMPANY' },
  { label: 'Guest', value: 'GUEST' }
];


  /* ------------------------ SUB CATEGORY TYPE ----------------------------- */

  loadSubCategoryType(): void {
    this.subCategoriesService.getSubCategoryById(this.subCategoryId).subscribe({
      next: (res: any) => {
        this.currentContentType = res.data.content_type;

        if (this.currentContentType === 'book') {
          this.form.get('chapter')?.setValidators([Validators.required]);
        } else {
          this.form.get('chapter')?.clearValidators();
        }

        this.form.get('chapter')?.updateValueAndValidity();
      },
      error: err => console.error('SubCategory load failed', err)
    });
  }

  get isBookContent(): boolean {
    return this.currentContentType === 'book';
  }

  /* ------------------------------- LOAD ---------------------------------- */

  loadContent(): void {
    this.loading = true;

    this.contentService
      .getContentById(this.subCategoryId, this.contentId!)
      .subscribe({
        next: (res: any) => {
          const data = res.data || res;

          this.form.patchValue({
            name: data.name,
            url: data.url,
            time: data.time,
            isFeatured: data.isFeatured,
            tags: (data.tags || []).join(', '),
            image: data.image || '',
            author: data.author || '',
            chapter: data.chapter || null,
            audiance: data.audiance || []
          });

          if (this.isPdf(data.url)) {
            this.safePdfUrl =
              this.sanitizer.bypassSecurityTrustResourceUrl(data.url);
          }

          this.loading = false;
        },
        error: err => {
          console.error('Load error', err);
          this.loading = false;
        }
      });
  }

  /* ------------------------------ UPLOADS -------------------------------- */

  onFileSelected(event: any): void {
  const file: File = event.target.files[0];
  if (!file) return;

  // ❌ BLOCK WRONG FILE TYPE
  if (!this.isValidFileForContentType(file)) {
    alert(this.getContentTypeErrorMessage()); // replace with toaster if needed
    event.target.value = ''; // reset input
    return;
  }

  this.isUploading = true;

  this.uploadService.uploadFile(file).subscribe({
    next: (res: any) => {
      if (res.success && res.uploadedFiles?.length) {
        const url = res.uploadedFiles[0];
        this.form.patchValue({ url });

        if (this.isPdf(url)) {
          this.safePdfUrl =
            this.sanitizer.bypassSecurityTrustResourceUrl(url);
        }
      }
      this.isUploading = false;
    },
    error: () => {
      this.isUploading = false;
    }
  });
}


  onImageSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    this.isUploading = true;

    this.uploadService.uploadFile(file).subscribe({
      next: (res: any) => {
        if (res.success && res.uploadedFiles?.length) {
          this.form.patchValue({ image: res.uploadedFiles[0] });
        }
        this.isUploading = false;
      },
      error: () => (this.isUploading = false)
    });
  }

  /* ------------------------------- SAVE ---------------------------------- */

  save(): void {
  if (this.form.invalid || this.mode === 'view') return;

  const url = this.form.value.url;

  if (
    (this.currentContentType === 'video' && !this.isVideo(url)) ||
    (this.currentContentType === 'audio' && !this.isAudio(url)) ||
    (this.currentContentType === 'book' && !this.isPdf(url))
  ) {
    alert(this.getContentTypeErrorMessage());
    return;
  }

  const payload = {
    ...this.form.value,
    tags: this.form.value.tags
      ? this.form.value.tags.split(',').map((t: string) => t.trim())
      : []
  };

  if (this.mode === 'edit' && this.contentId) {
    this.contentService
      .updateContent(this.subCategoryId, this.contentId, payload)
      .subscribe(() => this.goBack());
  } else {
    this.contentService
      .addContent(this.subCategoryId, payload)
      .subscribe(() => this.goBack());
  }
}


  /* ----------------------------- HELPERS --------------------------------- */

  isVideo(url: string): boolean {
    return /\.(mp4|webm|ogg|mov)$/i.test(url);
  }

  isAudio(url: string): boolean {
    return /\.(mp3|wav|aac|ogg)$/i.test(url);
  }

  isPdf(url: string): boolean {
    return /\.pdf$/i.test(url);
  }

  isImage(url: string): boolean {
    return /\.(jpg|jpeg|png|gif|webp)$/i.test(url);
  }


  isValidFileForContentType(file: File): boolean {
  const type = this.currentContentType;

  if (!type) return false;

  const fileType = file.type;

  if (type === 'video') {
    return fileType.startsWith('video/');
  }

  if (type === 'audio') {
    return fileType.startsWith('audio/');
  }

  if (type === 'book') {
    return fileType === 'application/pdf';
  }

  return false;
}


getContentTypeErrorMessage(): string {
  switch (this.currentContentType) {
    case 'video':
      return 'Only video files are allowed';
    case 'audio':
      return 'Only audio files are allowed';
    case 'book':
      return 'Only PDF files are allowed';
    default:
      return 'Invalid file type';
  }
}

  /* ------------------------------ NAV ------------------------------------ */

  goBack(): void {
    this.router.navigate(['/dashboard/content/list', this.subCategoryId]);
  }


  toggleAudience(value: string, event: Event) {
  const checked = (event.target as HTMLInputElement).checked;
  const current = this.form.value.audiance || [];

  if (checked) {
    this.form.patchValue({
      audiance: [...new Set([...current, value])]
    });
  } else {
    this.form.patchValue({
      audiance: current.filter((v: string) => v !== value)
    });
  }
}

}
