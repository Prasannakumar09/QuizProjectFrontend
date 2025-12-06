import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminUploadsComponent } from './admin-uploads.component';

const routes: Routes = [{ path: '', component: AdminUploadsComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminUploadsRoutingModule { }
