import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GuestUserService } from '../../../services/guest-user.servise';
@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  guests: any[] = [];
  page = 1;
  limit = 10;
  totalPages = 1;
  totalRecords = 0;
  search = '';

  constructor(
    private guestService: GuestUserService,
    private router: Router
  ){}

  ngOnInit() {
    this.loadGuests();
  }

  loadGuests() {
    this.guestService.getGuestList(this.page, this.limit , this.search).subscribe((res: any) => {
      this.guests = res.data;
      this.totalRecords = res.pagination.totalRecords;
      this.totalPages = res.pagination.totalPages;
    });
  }
  onSearch() {
    this.page = 1;
    this.loadGuests();
  }

  goToPage(p: number) {
    if (p < 1 || p > this.totalPages) return;
    this.page = p;
    this.loadGuests();
  }

  createGuest() {
    this.router.navigate(['/dashboard/guest', 'new'], { queryParams: { mode: 'create' } });
  }

  viewGuest(id: string) {
    this.router.navigate(['/dashboard/guest', id], { queryParams: { mode: 'view' } });
  }

  editGuest(id: string) {
    this.router.navigate(['/dashboard/guest', id], { queryParams: { mode: 'edit' } });
  }

  deleteGuest(id: string) {
    if (!confirm("Do you want to delete this guest user?")) return;
    this.guestService.deleteGuest(id).subscribe(() => {
      this.loadGuests();
    });
  }
}
