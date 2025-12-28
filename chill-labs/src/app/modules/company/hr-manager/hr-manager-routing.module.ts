import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HrListComponent } from './hr-list/hr-list.component';
import { HrDetailsComponent } from './hr-details/hr-details.component';

const routes: Routes = [
  { path: '', component: HrListComponent },
{ path: 'create', component: HrDetailsComponent },
{ path: 'details/:id', component: HrDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HrManagerRoutingModule { }
