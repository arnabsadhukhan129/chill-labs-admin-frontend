import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SchoolAdminRoutingModule } from './school-admin-routing.module';
import { AdminListComponent } from './admin-list/admin-list.component';
import { AdminDetailsComponent } from './admin-details/admin-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AdminListComponent,
    AdminDetailsComponent,
  ],
  imports: [
    CommonModule,
    SchoolAdminRoutingModule,
    FormsModule,
    ReactiveFormsModule

  ]
})
export class SchoolAdminModule { }
