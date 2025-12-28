import { TeamService } from '../../../../services/team.servise';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-team-details',
  templateUrl: './team-details.component.html',
  styleUrls: ['./team-details.component.css']
})
export class TeamDetailsComponent implements OnInit {

  form!: FormGroup;
  mode: 'create' | 'edit' | 'view' = 'create';
  teamId: string | null = null;
  isViewMode = false;
  currentUser: any

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private teamService: TeamService
  ) {}

  ngOnInit(): void {
    this.teamId = this.route.snapshot.paramMap.get('id');
     this.currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    this.form = this.fb.group({
      name: ['', Validators.required],
      companyCode: ['', Validators.required]
    });
     // ✅ Auto-fill company code for HR Manager (CREATE mode only)
    if (this.mode === 'create' && this.currentUser?.role === 'HR_MANAGER') {
      this.form.patchValue({
        companyCode: this.currentUser.companyCode
      });

      this.form.get('companyCode')?.disable(); // 🔒 lock field
    }

    if (this.teamId) {
      this.mode = 'view';
      this.isViewMode = true;
      // this.loadTeam();
      this.form.disable(); // 👈 view mode = readonly

         // 🔒 Keep company code locked for HR
    if (this.currentUser?.role === 'HR_MANAGER') {
      this.form.get('companyCode')?.disable();
    }
    }
  }

  // Load team details
  // loadTeam(): void {
  //   this.teamService.getTeamById(this.teamId!).subscribe((res: any) => {
  //     this.form.patchValue({
  //       name: res?.data?.name,
  //       companyCode: res?.data?.companyCode
  //     });
  //   });
  // }

  // Enable edit mode
  enableEdit(): void {
    this.mode = 'edit';
    this.isViewMode = false;
    this.form.enable();
  }

  // Create or Update
  save(): void {
    if (this.form.invalid) return;
  const payload = this.form.getRawValue();
    if (this.mode === 'create') {
      this.teamService.createTeam(payload).subscribe(() => {
        this.goBack();
      });
    }

    // if (this.mode === 'edit' && this.teamId) {
    //   this.teamService.updateTeam(this.teamId, this.form.value).subscribe(() => {
    //     this.goBack();
    //   });
    // }
  }

  // Back navigation
  goBack(): void {
    this.router.navigate(['/dashboard/teams']);
  }
}
