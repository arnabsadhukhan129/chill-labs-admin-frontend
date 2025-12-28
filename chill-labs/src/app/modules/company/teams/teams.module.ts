import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TeamsRoutingModule } from './teams-routing.module';
import { TeamListComponent } from './team-list/team-list.component';
import { TeamDetailsComponent } from './team-details/team-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    TeamListComponent,
    TeamDetailsComponent
  ],
  imports: [
    CommonModule,
    TeamsRoutingModule,
    FormsModule,
        ReactiveFormsModule

  ]
})
export class TeamsModule { }
