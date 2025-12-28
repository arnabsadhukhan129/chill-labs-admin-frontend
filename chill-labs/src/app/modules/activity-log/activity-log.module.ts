
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ActivityLogRoutingModule } from './activity-log-routing.module';
import { ListComponent } from './list/list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RolePipe } from '../../pipes/role.pipe';
import { DetailsComponent } from './details/details.component';


@NgModule({

  declarations: [
    ListComponent,
    RolePipe,
    DetailsComponent
  ],
  imports: [
    CommonModule,
    ActivityLogRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class ActivityLogModule { }
