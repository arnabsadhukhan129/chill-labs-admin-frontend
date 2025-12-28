
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TeamLeadService } from 'src/app/services/team-lead.servise';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {

  form!: FormGroup;
  mode: 'create' | 'details' = 'create';
  teamLeadId: string | null = null;


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private teamLeadService: TeamLeadService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.teamLeadId = this.route.snapshot.paramMap.get('id');
    this.mode = this.teamLeadId ? 'details' : 'create';

    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      code: ['', Validators.required],
      role: ['TEAMLEAD']
    });

    // if (this.teamLeadId) {
    //   this.loadDetails();
    // }
  }

  // loadDetails() {
  //   this.teamLeadService.getTeamLeadById(this.teamLeadId!).subscribe((res: any) => {
  //     this.form.patchValue(res.data);
  //   });
  // }

  save() {
    if (this.form.invalid) return;


    if (this.mode === 'create') {
      this.teamLeadService.createTeamLead(this.form.value).subscribe(() => {
        this.toastr.success('Team Lead created successfully');
        this.router.navigate(['/dashboard/team-lead']);
      });
    } else {
      // this.teamLeadService.updateTeamLead(this.teamLeadId!, this.form.value).subscribe(() => {
      //   alert('Updated successfully');
      // });
    }
  }

  goBack() {
    this.router.navigate(['/dashboard/team-lead']);
  }
}
