import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Chart from 'chart.js/auto';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.scss']
})
export class ResultsComponent implements OnInit {

  summary: any = null;
  answers: any[] = [];
  questions: any[] = [];
  quizId:any;
  animatedScore = 0;
  rank = '';
  rankClass = '';
  showWrongOnly = false;

  constructor(private router: Router) {}

  ngOnInit() {
    const state: any = history.state;
    this.quizId = localStorage.getItem('quizId');
    if (!state || !state.result) {
      this.router.navigate(['/']);
      return;
    }

    this.summary = state.result;
    this.answers = state.answers;
    this.questions = this.summary.questions;

    this.animateScore();
    this.assignRank();

    setTimeout(() => {
      this.loadPieChart();
      this.loadBarChart();
    }, 200);
  }

  animateScore() {
    let counter = 0;
    const interval = setInterval(() => {
      if (counter >= this.summary.score) {
        clearInterval(interval);
      } else {
        counter++;
        this.animatedScore = counter;
      }
    }, 30);
  }

  assignRank() {
    const percent = (this.summary.correct / this.questions.length) * 100;

    if (percent >= 80) {
      this.rank = "🏆 Gold";
      this.rankClass = "gold";
    } else if (percent >= 60) {
      this.rank = "🥈 Silver";
      this.rankClass = "silver";
    } else {
      this.rank = "🥉 Bronze";
      this.rankClass = "bronze";
    }
  }

  loadPieChart() {
    new Chart(document.getElementById('pieChart') as any, {
      type: 'doughnut',
      data: {
        labels: ['Correct', 'Wrong', 'Skipped'],
        datasets: [
          {
            data: [this.summary.correct, this.summary.wrong, this.summary.skipped],
            backgroundColor: ['#28a745', '#dc3545', '#6c757d'],
          }
        ]
      }
    });
  }

  loadBarChart() {
    new Chart(document.getElementById('barChart') as any, {
      type: 'bar',
      data: {
        labels: ['Correct', 'Wrong', 'Skipped'],
        datasets: [
          {
            label: 'Count',
            data: [this.summary.correct, this.summary.wrong, this.summary.skipped],
            backgroundColor: ['#28a745', '#dc3545', '#6c757d']
          }
        ]
      }
    });
  }

  getStatus(given: string | null, correct: string) {
    if (!given) return 'skipped';
    return given.toLowerCase() === correct.toLowerCase() ? 'correct' : 'wrong';
  }

  getStatusClass(given: string | null, correct: string) {
    return {
      'status-correct': this.getStatus(given, correct) === 'correct',
      'status-wrong': this.getStatus(given, correct) === 'wrong',
      'status-skipped': this.getStatus(given, correct) === 'skipped'
    };
  }

  retakeQuiz() {
    this.router.navigate(['/quiz', this.quizId]);
  }

  downloadPDF() {
    const DATA: any = document.body;
    const pdf = new jsPDF('p', 'mm', 'a4');

    html2canvas(DATA).then(canvas => {
      const imgWidth = 208;
      const imgHeight = canvas.height * imgWidth / canvas.width;

      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save('Quiz-Result.pdf');
    });
  }
}
