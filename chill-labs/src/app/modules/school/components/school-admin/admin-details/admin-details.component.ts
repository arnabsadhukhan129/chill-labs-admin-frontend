
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AdminService } from '../../../../../services/admin.servise';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-admin-details',
  templateUrl: './admin-details.component.html',
  styleUrls: ['./admin-details.component.css']
})
export class AdminDetailsComponent implements OnInit {

  form!: FormGroup;
  id!: string | null;
  mode: 'create' | 'view' | 'edit' = 'create';
  isViewMode = false;


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private adminService: AdminService,
    public router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.initForm();

    this.id = this.route.snapshot.paramMap.get('id');

    if (this.id) {
      this.mode = 'view';
      this.isViewMode = true;
      this.loadAdminDetails();
    }
  }

  initForm() {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [''], // only for create mode
      // role: ['', Validators.required],
      schoolCode: ['', Validators.required]
    });
  }

  loadAdminDetails() {
    this.adminService.getAdminById(this.id!).subscribe(res => {
      const admin = res.data;
      this.form.patchValue({
        name: admin.name,
        email: admin.email,
        role: admin.role
      });

      this.form.disable();
    });
  }

  enableEdit() {
    this.mode = 'edit';
    this.isViewMode = false;
    this.form.enable();
    this.form.get('password')?.disable(); // prevent showing password
  }

  save() {
    if (this.form.invalid) return;

    const payload = {
      ...this.form.value,
      role: 'SCHOOL_ADMIN'
    };

    const request$ =
      this.mode === 'create'
        ? this.adminService.createAdmin(payload)
        : this.adminService.updateAdmin(this.id!, payload);

    request$.subscribe({
      next: () => {
        this.goBack();
      },
      error: (err) => {

        const message =
          err?.error?.message || 'Something went wrong. Please try again.';
        this.toastr.error(message);
      }
    });
  }



  goBack() {
    this.router.navigate(['dashboard/school-admin']);
  }

}
