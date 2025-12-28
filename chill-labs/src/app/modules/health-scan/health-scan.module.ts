import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HealthScanRoutingModule } from './health-scan-routing.module';
import { ListComponent } from './list/list.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    ListComponent
  ],
  imports: [
    CommonModule,
    HealthScanRoutingModule,
    FormsModule
  ]
})
export class HealthScanModule { }
