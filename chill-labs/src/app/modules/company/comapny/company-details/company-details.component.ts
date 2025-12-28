import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CompanyService } from '../../../../services/company.servise';

@Component({
  selector: 'app-company-details',
  templateUrl: './company-details.component.html',
  styleUrls: ['./company-details.component.css']
})
export class CompanyDetailsComponent implements OnInit {

  form!: FormGroup;
  id!: string | null;
  mode: 'create' | 'view' | 'edit' = 'create';
  isViewMode = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private companyService: CompanyService
  ) {}

  ngOnInit(): void {
    this.initForm();

    // read route param - pattern used in list: '/dashboard/company/details/:id'
    this.id = this.route.snapshot.paramMap.get('id');

    // If param exists and is not 'new' -> view. If 'new' or null -> create.
    if (this.id && this.id !== 'new') {
      this.mode = 'view';
      this.isViewMode = true;
      this.loadCompanyDetails(this.id);
    } else {
      this.mode = 'create';
      this.isViewMode = false;
    }
  }

  initForm() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      // companyCode: ['', Validators.required]
    });
  }

  loadCompanyDetails(id: string) {
    this.loading = true;
    this.companyService.getCompanyById(id).subscribe({
      next: (res: any) => {
        const company = res.data || res; // adapt to your API shape
        this.form.patchValue({
          name: company.name,
        });

        // disable form in view mode
        this.form.disable();
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load company details', err);
        this.loading = false;
      }
    });
  }

  enableEdit() {
    this.mode = 'edit';
    this.isViewMode = false;
    this.form.enable();
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue();

    if (this.mode === 'create') {
      this.companyService.createCompany(payload).subscribe({
        next: () => this.goBack(),
        error: (err) => console.error('Create failed', err)
      });
    } else {
      // update
      if (!this.id) return;
      this.companyService.updateCompany(this.id, payload).subscribe({
        next: () => this.goBack(),
        error: (err) => console.error('Update failed', err)
      });
    }
  }

  goBack() {
    this.router.navigate(['/dashboard/company']);
  }
}
