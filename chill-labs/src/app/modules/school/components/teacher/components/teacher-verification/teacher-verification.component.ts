import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TeacherService } from '../../services/teacher.service';

@Component({
  selector: 'app-teacher-verification',
  templateUrl: './teacher-verification.component.html',
  styleUrls: ['./teacher-verification.component.css']
})
export class TeacherVerificationComponent implements OnInit {

  verifyForm!: FormGroup;
  isLoading = false;
  teacherEmail: string | null = null;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private teacherService: TeacherService
  ) {}

  ngOnInit(): void {
    this.teacherEmail = this.route.snapshot.queryParamMap.get('email');

    this.verifyForm = this.fb.group({
      email: [this.teacherEmail, [Validators.required, Validators.email]],
      role: ['TEACHER', Validators.required],
      code: ['', Validators.required]
    });
  }

  verifyTeacher() {
    if (this.verifyForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = null;

    const data = this.verifyForm.value;

    this.teacherService.codeVerification(data).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/dashboard/teachers']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err?.error?.message || 'Verification failed. Please try again.';
      }
    });
  }

  backToList() {
    this.router.navigate(['/dashboard/teachers']);
  }
}
