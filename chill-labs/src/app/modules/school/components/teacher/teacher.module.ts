import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { TeacherRoutingModule } from './teacher-routing.module';
import { TeacherListComponent } from './components/teacher-list/teacher-list.component';
import { TeacherDetailsComponent } from './components/teacher-details/teacher-details.component';
import { TeacherProfileComponent } from './components/teacher-profile/teacher-profile.component';
import { TeacherVerificationComponent } from './components/teacher-verification/teacher-verification.component';


@NgModule({
  declarations: [
    TeacherListComponent,
    TeacherDetailsComponent,
    TeacherProfileComponent,
    TeacherVerificationComponent
  ],
  imports: [
    CommonModule,
    TeacherRoutingModule,
     FormsModule,
    ReactiveFormsModule
  ]
})
export class TeacherModule { }
