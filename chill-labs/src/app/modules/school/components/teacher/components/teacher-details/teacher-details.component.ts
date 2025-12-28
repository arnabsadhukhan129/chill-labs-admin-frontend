import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { TeacherService } from '../../services/teacher.service';
@Component({
  selector: 'app-teacher-details',
  templateUrl: './teacher-details.component.html',
  styleUrls: ['./teacher-details.component.css']
})
export class TeacherDetailsComponent implements OnInit {

  teacherForm!: FormGroup;
  mode: 'create' | 'edit' | 'view' = 'create';
  teacherId: string | null = null;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private teacherService: TeacherService
  ) {}

  ngOnInit(): void {
    this.teacherForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['']
    });

    this.route.queryParams.subscribe(params => {
      this.mode = params['mode'];
    });

    this.teacherId = this.route.snapshot.params['id'];

    if (this.teacherId !== 'new') {
      this.loadTeacher();
    }

    if (this.mode === 'view') {
      this.teacherForm.disable();
    }
  }

  loadTeacher() {
    this.isLoading = true;
    this.teacherService.getTeacherById(this.teacherId!).subscribe((res: any) => {
      this.teacherForm.patchValue(res.data);
      this.isLoading = false;
    });
  }

  saveTeacher() {
    if (this.teacherForm.invalid) return;

    this.isLoading = true;
    const data = this.teacherForm.value;

   if (this.mode === 'create') {
  this.teacherService.createTeacher(data).subscribe((res: any) => {
    this.router.navigate(['/dashboard/teachers/verification'], {
      queryParams: { email: data.email }
    });
  });
}

    else if (this.mode === 'edit') {
      this.teacherService.updateTeacher(this.teacherId!, data).subscribe(() => {
        this.backToList();
      });
    }
  }

  enableEdit() {
    this.mode = 'edit';
    this.teacherForm.enable();
  }

  deleteTeacher() {
    if (!confirm('Are you sure to delete this teacher?')) return;

    this.teacherService.deleteTeacher(this.teacherId!).subscribe(() => {
      this.backToList();
    });
  }

  backToList() {
    this.router.navigate(['/dashboard/teachers']);
  }
}
