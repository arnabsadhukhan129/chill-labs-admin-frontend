import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ActivityLogService } from '../../../services/activity-log.servise';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrls: ['./details.component.css']
})
export class DetailsComponent implements OnInit {

  type!: 'class' | 'team';
  refId!: string;

  activities: any[] = [];
  loading = false;
  logs: any[] = [];
  page = 1;
  limit = 10;
  totalPages = 1;
  totalRecords = 0;
  search = '';
  userName = '';
  breadcrumbLabel = '';
  breadcrumbLink = '';
  constructor(
    private route: ActivatedRoute,
    private activityService: ActivityLogService
  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.type = params['type'];
      this.refId = params['id'];
      this.setBreadcrumb();
      this.page = 1;
      this.getActivities();
    });
  }

  setBreadcrumb() {
    if (this.type === 'class') {
      this.breadcrumbLabel = 'Class';
      this.breadcrumbLink = '/dashboard/schools/classes';
    } else if (this.type === 'team') {
      this.breadcrumbLabel = 'Team';
      this.breadcrumbLink = '/dashboard/teams';
    }
  }


  getActivities() {
    this.loading = true;

    this.activityService
      .getLogById(this.refId, this.page, this.limit, this.search)
      .subscribe({
        next: (res: any) => {
          this.logs = res.logs || [];
          this.totalRecords = res.total || 0;
          this.totalPages = res.totalPages || 1;
          if (this.logs.length > 0 && this.logs[0].user?.name) {
            this.userName = this.logs[0].user.name;
          }
          this.loading = false;
        },
        error: (err) => {
          console.error('Activity log error:', err);
          this.loading = false;
        }
      });
  }

  onSearch() {
    this.page = 1;
    this.getActivities();
  }

  goToPage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.page = page;
    this.getActivities();
  }
}
