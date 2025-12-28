import { Component, OnInit } from '@angular/core';
import { HealthScanService } from '../../../services/health-scan.servise';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  scans: any[] = [];
  loading = false;

  // pagination
  page = 1;
  limit = 10;
  totalPages = 0;
  totalRecords = 0;

  // search
  search = '';

  constructor(private healthScanService: HealthScanService) { }

  ngOnInit(): void {
    this.fetchScans();
  }

  fetchScans(): void {
    this.loading = true;

    this.healthScanService
      .getScanList(this.page, this.limit, this.search)
      .subscribe({
        next: (res: any) => {
          this.scans = res?.data || [];
          this.totalRecords = res?.total || 0;
          this.totalPages = Math.ceil(this.totalRecords / this.limit);
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
        }
      });
  }

  onSearch(): void {
    this.page = 1;
    this.fetchScans();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages) return;
    this.page = page;
    this.fetchScans();
  }
}
