import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HrManagerRoutingModule } from './hr-manager-routing.module';
import { HrListComponent } from './hr-list/hr-list.component';
import { HrDetailsComponent } from './hr-details/hr-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    HrListComponent,
    HrDetailsComponent
  ],
  imports: [
    CommonModule,
    HrManagerRoutingModule,
    FormsModule,
        ReactiveFormsModule

  ]
})
export class HrManagerModule { }
