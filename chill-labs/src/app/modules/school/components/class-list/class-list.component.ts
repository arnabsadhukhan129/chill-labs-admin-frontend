import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ClassesService } from '../../services/classes.service';

@Component({
  selector: 'app-class-list',
  templateUrl: './class-list.component.html',
  styleUrls: ['./class-list.component.css']
})
export class ClassListComponent implements OnInit {

  classes: any[] = [];
  page = 1;
  limit = 10;
  totalRecords = 0;
  search = '';
  currentUser: any
  selectedClass: any = null;
  showModal = false;

  constructor(
    private classService: ClassesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadClassList();
     const user = localStorage.getItem("currentUser");
  this.currentUser = user ? JSON.parse(user) : null;
  }

  loadClassList() {
    this.classService.getClassList(this.page, this.limit , this.search).subscribe({
      next: (res: any) => {
        this.classes = res.data || [];
        this.page = res.pagination.currentPage;
        this.limit = res.pagination.limit;
        this.totalRecords = res.pagination.totalRecords;
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }

  onSearch() {
    this.page = 1;
    this.loadClassList();
  }
  get totalPages() {
    return Math.ceil(this.totalRecords / this.limit);
  }

  goToPage(p: number) {
    if (p >= 1 && p <= this.totalPages) {
      this.page = p;
      this.loadClassList();
    }
  }

  viewClass(id: string) {
    this.router.navigate(['/dashboard/classes/details', id], { queryParams: { mode: 'view' } });
  }

  editClass(id: string) {
    this.router.navigate(['/dashboard/classes/details', id], { queryParams: { mode: 'edit' } });
  }

  createClass() {
    this.router.navigate(['/dashboard/schools/classes/details', 'new'], { queryParams: { mode: 'create' } });
  }

  deleteClass(id: string) {
    if (confirm('Do you want to delete this class?')) {
      this.classService.deleteClass(id).subscribe(() => {
        this.loadClassList();
      });
    }
  }


  openClassModal(classItem: any) {
  this.selectedClass = classItem;
  this.showModal = true;
}

closeModal() {
  this.showModal = false;
  this.selectedClass = null;
}


goToActivity(type: 'class' | 'team', id: string) {

  // Close modal first
  this.closeModal();

  // Redirect based on type
  if (type === 'class') {
    this.router.navigate(['/dashboard/activity-log/details'], {
      queryParams: {
        type: 'class',
        id: id
      }
    });
  }

  if (type === 'class') {
    this.router.navigate(['/dashboard/activity-log/details'], {
      queryParams: {
        type: 'class',
        id: id
      }
    });
  }
}


}
