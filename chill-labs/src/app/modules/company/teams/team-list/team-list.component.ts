import { Component, OnInit } from '@angular/core';
import { TeamService } from '../../../../services/team.servise';
import { Router } from '@angular/router';
@Component({
  selector: 'app-team-list',
  templateUrl: './team-list.component.html',
  styleUrls: ['./team-list.component.css']
})
export class TeamListComponent implements OnInit {

  teamList: any[] = [];
  page = 1;
  limit = 10;
  totalPages = 1;
  totalRecords = 0;
  search = '';
  currentUser: any;
  selectedTeam: any = null;
  showTeamModal = false;

  constructor(
    private teamService: TeamService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadTeams();
    const user = localStorage.getItem("currentUser");
  this.currentUser = user ? JSON.parse(user) : null;
  }

  loadTeams() {
    this.teamService.getTeamList(this.page, this.limit , this.search).subscribe({
      next: (res: any) => {
        this.teamList = res.data || [];
        this.totalRecords = res.pagination?.total || this.teamList.length;
        this.totalPages = Math.ceil(this.totalRecords / this.limit);
      },
      error: (err) => console.error(err)
    });
  }

  onSearch() {
    this.page = 1;
    this.loadTeams();
  }

  goToPage(newPage: number) {
    this.page = newPage;
    this.loadTeams();
  }

  createTeam() {
    this.router.navigate(['/dashboard/teams/create']);
  }

  viewTeam(id: string) {
    this.router.navigate(['/dashboard/team/view', id]);
  }

  editTeam(id: string) {
    this.router.navigate(['/dashboard/team/edit', id]);
  }

  deleteTeam(id: string) {
    if (!confirm("Are you sure?")) return;
    this.teamService.deleteTeam(id).subscribe(() => this.loadTeams());
  }


  openTeamModal(team: any) {
  this.selectedTeam = team;
  this.showTeamModal = true;
}

closeTeamModal() {
  this.showTeamModal = false;
  this.selectedTeam = null;
}


openActivityDetails(type: 'team' | 'class', id: string) {
  this.closeTeamModal(); // close modal first

  this.router.navigate(['/dashboard/activity-log/details'], {
    queryParams: { type, id }
  });
}

}