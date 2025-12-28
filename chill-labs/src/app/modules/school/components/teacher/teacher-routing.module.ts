import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TeacherListComponent } from './components/teacher-list/teacher-list.component';
import { TeacherDetailsComponent } from './components/teacher-details/teacher-details.component';
import { TeacherProfileComponent } from './components/teacher-profile/teacher-profile.component';
import { TeacherVerificationComponent } from './components/teacher-verification/teacher-verification.component';

const routes: Routes = [
  { 
    path: '', 
    component: TeacherListComponent 
  },
  { 
    path: 'details/:id', 
    component: TeacherDetailsComponent 
  },
  { 
    path: 'profile', 
    component: TeacherProfileComponent 
  },
  {
  path: 'verification',
  component: TeacherVerificationComponent
}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TeacherRoutingModule { }