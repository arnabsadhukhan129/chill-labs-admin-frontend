import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CmsRoutingModule } from './cms-routing.module';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsConditionComponent } from './terms-condition/terms-condition.component';
import { AccountDeletionComponent } from './account-deletion/account-deletion.component';


@NgModule({
  declarations: [
    PrivacyPolicyComponent,
    TermsConditionComponent,
    AccountDeletionComponent
  ],
  imports: [
    CommonModule,
    CmsRoutingModule
  ]
})
export class CmsModule { }
