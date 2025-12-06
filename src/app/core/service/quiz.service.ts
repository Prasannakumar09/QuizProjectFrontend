import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class QuizService {
  API = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  getSubjects() {
    return this.http.get(`${this.API}/subjects`);
  }

  startQuiz(id: string) {
    return this.http.get(`${this.API}/start/${id}`);
  }

  submitQuiz(id: string, answers: any[]) {
    return this.http.post(`${this.API}/submit/${id}`, { answers });
  }

  uploadQuestions(payload: any) {
    return this.http.post(`${this.API}/upload`, payload);
  }
}
