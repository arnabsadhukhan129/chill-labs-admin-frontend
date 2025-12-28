import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../../../services/admin.servise';

@Component({
  selector: 'app-hr-details',
  templateUrl: './hr-details.component.html',
  styleUrls: ['./hr-details.component.css']
})
export class HrDetailsComponent implements OnInit {

  form!: FormGroup;
  id!: string | null;
  mode: 'create' | 'view' | 'edit' = 'create';
  isViewMode = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private adminService: AdminService,
    private router: Router
  ) {}

  ngOnInit() {
    this.initForm();
    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      this.mode = 'view';
      this.isViewMode = true;
      this.loadDetails();
    }
  }

  initForm() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      companyCode: ['', Validators.required],
      password: [''],
      role: ['HR_MANAGER']
    });
  }

  loadDetails() {
    this.adminService.getAdminById(this.id!).subscribe((res: any) => {
      this.form.patchValue(res.data);
      this.form.disable();
    });
  }

  enableEdit() {
    this.mode = 'edit';
    this.isViewMode = false;
    this.form.enable();
    this.form.get('password')?.disable();
  }

  save() {
    if (this.form.invalid) return;

    const body = this.form.getRawValue();

    if (this.mode === 'create') {
      this.adminService.createAdmin(body).subscribe(() => this.goBack());
    } else {
      this.adminService.updateAdmin(this.id!, body).subscribe(() => this.goBack());
    }
  }

  goBack() {
    this.router.navigate(['/dashboard/hr']);
  }
}
