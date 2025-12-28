import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClassesService } from '../../services/classes.service';

@Component({
  selector: 'app-class-details',
  templateUrl: './class-details.component.html',
  styleUrls: ['./class-details.component.css']
})
export class ClassDetailsComponent implements OnInit {

  id: string | null = null;
  mode: 'view' | 'edit' | 'create' = 'create';

  currentUser: any = null;

  form = {
    name: '',
    schoolCode: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private classService: ClassesService
  ) {}

  ngOnInit(): void {

    // 🔐 Get current user
    const user = localStorage.getItem('currentUser');
    this.currentUser = user ? JSON.parse(user) : null;

    // Route params
    this.id = this.route.snapshot.paramMap.get('id');

    this.route.queryParams.subscribe(params => {
      this.mode = params['mode'] || 'view';

      // ✅ AUTO-FILL schoolCode FOR SCHOOL ADMIN (CREATE MODE)
      if (
        this.mode === 'create' &&
        this.currentUser?.role === 'SCHOOL_ADMIN'
      ) {
        this.form.schoolCode = this.currentUser.schoolCode;
      }
    });

    // Load class details
    if (this.id && this.id !== 'new') {
      this.loadClass();
    }
  }

  // 🔄 Load existing class
  loadClass() {
    this.classService.getClassById(this.id!).subscribe({
      next: (res: any) => {
        this.form.name = res.data.name;
        this.form.schoolCode = res.data.schoolCode;
      },
      error: (err) => {
        console.error('Load error:', err);
      }
    });
  }

  // 💾 Save (Create / Update)
  save() {

    // Safety: enforce schoolCode for SCHOOL_ADMIN
    if (this.currentUser?.role === 'SCHOOL_ADMIN') {
      this.form.schoolCode = this.currentUser.schoolCode;
    }

    if (this.mode === 'edit' && this.id) {
      this.classService.updateClass(this.id, this.form).subscribe(() => {
        this.goBack();
      });
    } 
    else {
      this.classService.createClass(this.form).subscribe(() => {
        this.goBack();
      });
    }
  }

  // 🔙 Back
  goBack() {
    this.router.navigate(['/dashboard/schools/classes']);
  }

  // 🔒 Helpers for template
  get isViewMode(): boolean {
    return this.mode === 'view';
  }

  get isSchoolAdmin(): boolean {
    return this.currentUser?.role === 'SCHOOL_ADMIN';
  }
}
