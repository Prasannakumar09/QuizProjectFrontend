import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SubjectsRoutingModule } from './subjects-routing.module';
import { SubjectsComponent } from './subjects.component';
import { HttpClientModule } from '@angular/common/http';
import { QuizService } from '../../core/service/quiz.service';


@NgModule({
  declarations: [
    SubjectsComponent
  ],
  imports: [
    CommonModule,
    SubjectsRoutingModule,
    HttpClientModule
  ],
  providers:[QuizService]
})
export class SubjectsModule { }
