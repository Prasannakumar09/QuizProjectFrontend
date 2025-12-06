import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'admin-uploads',
    loadChildren: () =>
      import('./features/admin-uploads/admin-uploads.module').then(
        (m) => m.AdminUploadsModule
      ),
  },
  {
    path: '',
    loadChildren: () =>
      import('./features/subjects/subjects.module').then(
        (m) => m.SubjectsModule
      ),
  },
  {
    path: 'results',
    loadChildren: () =>
      import('./features/results/results.module').then((m) => m.ResultsModule),
  },
  {
    path: 'quiz',
    loadChildren: () =>
      import('./features/quiz/quiz.module').then((m) => m.QuizModule),
  },
  {
    path:"**",
    redirectTo:''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
