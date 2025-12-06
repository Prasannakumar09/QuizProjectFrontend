import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from '../../core/service/quiz.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.scss']   
})
export class QuizComponent implements OnInit, OnDestroy {

  subjectId = '';
  subjectName = '';
  questions: any[] = [];
  answers: any = {};       
  status: any = {};       
  currentIndex = 0;
  timer: any;
  timeLeft = 600;

  minutes = '00';
  seconds = '00';

  constructor(
    private route: ActivatedRoute,
    private qs: QuizService,
    private router: Router
  ) {}

  ngOnInit() {
    this.subjectId = this.route.snapshot.paramMap.get('id')!;

    this.qs.startQuiz(this.subjectId).subscribe((res: any) => {
      this.subjectName = res.subjectName;
      this.questions = res.questions;

      this.questions.forEach(q => {
        this.status[q.qNo] = "notvisited";
      });

      this.status[this.questions[0].qNo] = "current";

      this.timeLeft = res.timeLimitMinutes * 60;
      this.updateTimerDisplay();
      this.startTimer();
    });
  }

  updateTimerDisplay() {
    this.minutes = String(Math.floor(this.timeLeft / 60)).padStart(2, '0');
    this.seconds = String(this.timeLeft % 60).padStart(2, '0');
  }

  startTimer() {
    this.timer = setInterval(() => {
      this.timeLeft--;
      this.updateTimerDisplay();

      if (this.timeLeft <= 0) {
        this.submitQuiz();
      }
    }, 1000);
  }

  selectOption(i: number) {
    const q = this.questions[this.currentIndex];

    this.answers[q.qNo] = i;         
    this.status[q.qNo] = "answered"; 
  }

  goTo(index: number) {
    const currentQ = this.questions[this.currentIndex];

    if (this.answers[currentQ.qNo] === undefined) {
      this.status[currentQ.qNo] = "visited";
    }

    this.currentIndex = index;
    this.status[this.questions[index].qNo] = "current";
  }

  prev() {
    if (this.currentIndex > 0) {
      const currentQ = this.questions[this.currentIndex];
      if (this.answers[currentQ.qNo] === undefined) this.status[currentQ.qNo] = "visited";

      this.currentIndex--;
      this.status[this.questions[this.currentIndex].qNo] = "current";
    }
  }

  next() {
    if (this.currentIndex < this.questions.length - 1) {
      const currentQ = this.questions[this.currentIndex];
      if (this.answers[currentQ.qNo] === undefined) this.status[currentQ.qNo] = "visited";

      this.currentIndex++;
      this.status[this.questions[this.currentIndex].qNo] = "current";
    }
  }

  markForReview() {
    const q = this.questions[this.currentIndex];
    this.status[q.qNo] = "review";
  }

  submitQuiz() {
    clearInterval(this.timer);

    const finalAnswers = this.questions.map(q => ({
      qNo: q.qNo,
      givenAnswer: this.answers[q.qNo] !== undefined
        ? q.options[this.answers[q.qNo]]  
        : null
    }));

    this.qs.submitQuiz(this.subjectId, finalAnswers).subscribe(res => {
      this.router.navigate(['/results', this.subjectId], {
        state: { 
          result: res,
          answers: finalAnswers,
          questions: this.questions
        }
      });
    });
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }

}
