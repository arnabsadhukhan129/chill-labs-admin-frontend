import { Component, OnInit } from '@angular/core';
import { ActivityLogService } from 'src/app/services/activity-log.servise';

@Component({
 selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  logs: any[] = [];
  page = 1;
  limit = 10;
  totalRecords = 0;
  loading = false;
  search = '';

  constructor(private activityLogService: ActivityLogService) {}

  ngOnInit(): void {
    this.loadLogs();
  }

  loadLogs() {
    this.loading = true;
    this.activityLogService.getLogList(this.page, this.limit , this.search).subscribe({
      next: (res: any) => {
        this.logs = res.logs || [];
        this.totalRecords = res.total || 0;
        this.loading = false;
        // console.log(res)
      },
      error: (err) => {
        console.error('API Error:', err);
        this.loading = false;
      }
    });
  }
  onSearch() {
    this.page = 1;
    this.loadLogs();
  }

  get totalPages() {
    return Math.ceil(this.totalRecords / this.limit);
  }

  goToPage(p: number) {
    if (p >= 1 && p <= this.totalPages) {
      this.page = p;
      this.loadLogs();
    }
  }
}
