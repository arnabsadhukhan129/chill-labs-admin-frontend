import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ComapnyRoutingModule } from './comapny-routing.module';
import { CompanyDetailsComponent } from './company-details/company-details.component';
import { CompanyListComponent } from './company-list/company-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    CompanyDetailsComponent,
    CompanyListComponent
  ],
  imports: [
    CommonModule,
    ComapnyRoutingModule,
    FormsModule,
            ReactiveFormsModule

  ]
})
export class ComapnyModule { }
