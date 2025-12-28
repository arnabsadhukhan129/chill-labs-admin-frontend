import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SchoolRoutingModule } from './school-routing.module';
import { SchoolListComponent } from './components/school-list/school-list.component';
import { SchoolDetailsComponent } from './components/school-details/school-details.component';
import { ClassListComponent } from './components/class-list/class-list.component';
import { ClassDetailsComponent } from './components/class-details/class-details.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentDetailsComponent } from './components/student-details/student-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    SchoolListComponent,
    SchoolDetailsComponent,
    ClassListComponent,
    ClassDetailsComponent,
    StudentListComponent,
    StudentDetailsComponent,
  
  ],
  imports: [
    CommonModule,
    SchoolRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class SchoolModule { }