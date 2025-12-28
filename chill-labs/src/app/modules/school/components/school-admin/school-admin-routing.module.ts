import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminListComponent } from './admin-list/admin-list.component';
import { AdminDetailsComponent } from './admin-details/admin-details.component';

const routes: Routes = [
  { path: '', component: AdminListComponent },
  { path: 'create', component: AdminDetailsComponent },
  { path: 'details/:id', component: AdminDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SchoolAdminRoutingModule { }
