import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { EmployeeService } from 'src/app/services/employee.servise';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css']
})
export class ListComponent implements OnInit {

  employeeList: any[] = [];
  page = 1;
  limit = 10;
  totalPages = 1;
  totalRecords = 0;
  search = '';

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getEmployeeList(this.page, this.limit , this.search).subscribe({
      next: (res: any) => {
        this.employeeList = res.data || [];
        this.totalRecords = res.pagination?.total || this.employeeList.length;
        this.totalPages = Math.ceil(this.totalRecords / this.limit);
      },
      error: (err) => console.error(err)
    });
  }

  onSearch() {
    this.page = 1;
    this.loadEmployees();
  }
  goToPage(newPage: number) {
    this.page = newPage;
    this.loadEmployees();
  }

  createEmployee() {
    this.router.navigate(['/dashboard/employees/create']);
  }

  viewEmployee(id: string) {
    this.router.navigate(['/dashboard/employees/view', id]);
  }

  editEmployee(id: string) {
    this.router.navigate(['/dashboard/employees/edit', id]);
  }

  deleteEmployee(id: string) {
    console.log(id,"==========")
    if (!confirm("Are you sure?")) return;
    this.employeeService.deleteEmployee(id).subscribe(() => this.loadEmployees());
  }

}

