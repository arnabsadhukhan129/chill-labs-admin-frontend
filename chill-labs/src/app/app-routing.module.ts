import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './modules/components/login/login.component';
import { DashboardComponent } from './modules/components/dashboard/dashboard.component';
import { SuperAdminComponent } from './modules/components/super-admin/super-admin.component';
import { HrManagerComponent } from './modules/components/hr-manager/hr-manager.component';
import { SchoolAdminComponent } from './modules/components/school-admin/school-admin.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {path:'cms',loadChildren: () => import('./modules/cms/cms.module').then(m => m.CmsModule)},

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'SUPER_ADMIN',
        component: SuperAdminComponent,
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'] }
      },
      {
        path: 'HR_MANAGER',
        component: HrManagerComponent,
        canActivate: [AuthGuard],
        data: { roles: ['HR_MANAGER'] }
      },
      {
        path: 'SCHOOL_ADMIN',
        component: SchoolAdminComponent,
        canActivate: [AuthGuard],
        data: { roles: ['SCHOOL_ADMIN'] }
      },
      // Lazy load School Module
      {
        path: 'schools',
        loadChildren: () => import('./modules/school/school.module').then(m => m.SchoolModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN', 'HR_MANAGER', 'SCHOOL_ADMIN'] }
      },
      // Lazy load Teacher Module
      {
        path: 'teachers',
        loadChildren: () => import('./modules/school/components/teacher/teacher.module').then(m => m.TeacherModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN', 'HR_MANAGER', 'SCHOOL_ADMIN'] }
      },
      // Lazy load Student Module
      {
        path: 'school-admin',
        loadChildren: () => import('./modules/school/components/school-admin/school-admin.module').then(m => m.SchoolAdminModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN',  'SCHOOL_ADMIN'] }
      },
      // Lazy load HR Manager Module
      {
        path: 'hr',
        loadChildren: () => import('./modules/company/hr-manager/hr-manager.module').then(m => m.HrManagerModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN', 'HR_MANAGER'] }
      },
      // Lazy load Company Module
      {
        path: 'company',
        loadChildren: () => import('./modules/company/comapny/comapny.module').then(m => m.ComapnyModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'] }
      },
      // Lazy load Guest User Module
      {
        path: 'guest-user',
        loadChildren: () => import('./modules/guest-user/guest-user.module').then(m => m.GuestUserModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'  ] }
      },
      // Lazy load Teams Module

      {
        path: 'teams',
        loadChildren: () => import('./modules/company/teams/teams.module').then(m => m.TeamsModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN' , 'HR_MANAGER'] }
      },
      // Lazy load Team Lead Module
      {
        path: 'team-lead',
        loadChildren: () => import('./modules/company/team-lead/team-lead.module').then(m => m.TeamLeadModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN' , 'HR_MANAGER'] }
      },
      // Lazy load Employees Module
      {
        path: 'employees',
        loadChildren: () => import('./modules/company/employees/employees.module').then(m => m.EmployeesModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN' , 'HR_MANAGER'] }
      },
      // Lazy load Category Module
      { path: 'categories',
        loadChildren: () => import('./modules/home/category/category.module').then(m => m.CategoryModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'] }
      },
      // Lazy load Sub-Category Module
      { path: 'sub-categories',
        loadChildren: () => import('./modules/home/sub-category/sub-category.module').then(m => m.SubCategoryModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'] }
      },
      // Lazy load Content Module
      { path: 'content',
        loadChildren: () => import('./modules/home/content/content.module').then(m => m.ContentModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'] }
      },
      // Lazy load Activity Log Module
      { path: 'activity-log',
        loadChildren: () => import('./modules/activity-log/activity-log.module').then(m => m.ActivityLogModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'] }
      },
      //Lazy load Inspiration
      {
        path: 'inspiration',
        loadChildren: () => import('./modules/home/inspiration/inspiration.module').then(m => m.InspirationModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'] }
      },

      // Lazy load Health Scan Module
      {
        path: 'health-scan',
        loadChildren: () => import('./modules/health-scan/health-scan.module').then(m => m.HealthScanModule),
        canActivate: [AuthGuard],
        data: { roles: ['SUPER_ADMIN'] }
      },

    ]
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' } // Wildcard route for 404
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }