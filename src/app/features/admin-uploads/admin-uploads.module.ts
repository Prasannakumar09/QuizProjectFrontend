import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminUploadsRoutingModule } from './admin-uploads-routing.module';
import { AdminUploadsComponent } from './admin-uploads.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AdminUploadsComponent
  ],
  imports: [
    CommonModule,
    AdminUploadsRoutingModule,
    ReactiveFormsModule
  ]
})
export class AdminUploadsModule { }
