

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './modules/components/login/login.component';
import { DashboardComponent } from './modules/components/dashboard/dashboard.component';
import { SuperAdminComponent } from './modules/components/super-admin/super-admin.component';
import { HrManagerComponent } from './modules/components/hr-manager/hr-manager.component';
import { SchoolAdminComponent } from './modules/components/school-admin/school-admin.component';
import { DragDropModule } from '@angular/cdk/drag-drop';



import { ApiInterceptor } from './interceptors/api.interceptor';

@NgModule({


  declarations: [
    AppComponent,
    LoginComponent,
    // DashboardComponent,
    SuperAdminComponent,
    HrManagerComponent,
    SchoolAdminComponent,

  ],

  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    DragDropModule,
    ToastrModule.forRoot({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    })
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ApiInterceptor,
      multi: true,
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
