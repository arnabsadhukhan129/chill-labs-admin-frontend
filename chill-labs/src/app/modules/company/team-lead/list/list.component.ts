import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TeamLeadService } from 'src/app/services/team-lead.servise';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  teamLeadList: any[] = [];
  page = 1;
  limit = 10;
  totalPages = 1;
  totalRecords = 0;
  search = '';
  currentUser: any;
  constructor(
    private teamLeadService: TeamLeadService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadTeamLeads();
    const user = localStorage.getItem("currentUser");
  this.currentUser = user ? JSON.parse(user) : null;

  }
  loadTeamLeads() {
    this.teamLeadService.getTeamLeadList(this.page, this.limit, this.search).subscribe({
      next: (res: any) => {
        this.teamLeadList = res.data || [];
        this.totalRecords = res.pagination?.total || this.teamLeadList.length;
        this.totalPages = Math.ceil(this.totalRecords / this.limit);
      },
      error: (err) => console.error(err)
    });
  }

   onSearch() {
    this.page = 1;
    this.loadTeamLeads();
  }
  goToPage(newPage: number) {
    this.page = newPage;
    this.loadTeamLeads();
  }

  createTeamLead() {
    this.router.navigate(['/dashboard/team-lead/create']);
  }

  viewTeamLead(id: string) {
    this.router.navigate(['/dashboard/team-leads/view', id]);
  }

  editTeamLead(id: string) {
    this.router.navigate(['/dashboard/team-leads/edit', id]);
  }

  deleteTeamLead(id: string) {
    if (!confirm("Are you sure?")) return;
    this.teamLeadService.deleteTeamLead(id).subscribe(() => this.loadTeamLeads());
  }

}
