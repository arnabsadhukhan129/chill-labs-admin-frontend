
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SchoolService } from '../../services/school.service';
import { ChangeDetectorRef } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-school-details',
  templateUrl: './school-details.component.html',
  styleUrls: ['./school-details.component.css']
})
export class SchoolDetailsComponent implements OnInit {

  form!: FormGroup;
  mode: string = 'view';
  schoolId: string | null = null;
  isViewMode = true;


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    private schoolService: SchoolService,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      // code: ['', Validators.required]
    });

    // Detect mode change
    this.route.queryParams.subscribe(params => {
      this.mode = params['mode'] || 'view';
      this.isViewMode = this.mode === 'view';
      this.updateModeState();
    });

    // Detect ID change
    this.route.params.subscribe(param => {
      this.schoolId = param['id'];
      if (this.schoolId && this.schoolId !== 'new') {
        this.loadDetails();
      }
    });
  }

  loadDetails() {
    this.schoolService.getSchoolById(this.schoolId!)
      .subscribe((res: any) => {
        this.form.patchValue(res.data);
        this.updateModeState();
      });
  }

  updateModeState() {
    if (this.isViewMode) {
      this.form.disable();
    } else {
      this.form.enable();
    }
    this.cdr.detectChanges(); // refresh UI bindings
  }

  save() {
    if (this.form.invalid) return;


    if (this.mode === 'create') {
      this.schoolService.createSchool(this.form.value).subscribe(() => {
        this.toastr.success("School created successfully!");
        this.backToList();
      });
    }
    else if (this.mode === 'edit') {
      this.schoolService.updateSchool(this.schoolId!, this.form.value).subscribe(() => {
        this.toastr.success("School updated successfully!");
        this.backToList();
      });
    }
  }

  enableEdit() {
    this.router.navigate(['/dashboard/schools/details', this.schoolId], {
      queryParams: { mode: 'edit' }
    });
  }

  backToList() {
    this.router.navigate(['/dashboard/schools']);
  }
}
