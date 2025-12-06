import { Component } from '@angular/core';
import { QuizService } from '../../core/service/quiz.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subjects',
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.scss'
})
export class SubjectsComponent {
subjects: any[] = [];

  constructor(private qs: QuizService, private router: Router) {}

  ngOnInit() {
    this.qs.getSubjects().subscribe((res: any) => {
      this.subjects = res;
    });
  }

  startQuiz(id: string) {
    this.router.navigate(['/quiz', id]);
    console.log(id)
    localStorage.setItem('quizId',id)
  }
}
