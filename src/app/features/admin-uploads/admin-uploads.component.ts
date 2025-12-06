import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { QuizService } from '../../core/service/quiz.service';

@Component({
  selector: 'app-admin-uploads',
  templateUrl: './admin-uploads.component.html',
  styleUrl: './admin-uploads.component.scss'
})
export class AdminUploadsComponent implements OnInit {

  quizForm!: FormGroup;

  constructor(private fb: FormBuilder, private qs: QuizService) {}

  ngOnInit() {
    this.quizForm = this.fb.group({
      subjectName: ['', Validators.required],
      createdBy: ['', Validators.required],
      questions: this.fb.array([])
    });

    this.addQuestion();
  }

  get questionsArray() {
    return this.quizForm.get('questions') as FormArray;
  }

  newQuestion(): FormGroup {
    return this.fb.group({
      question: ['', Validators.required],
      options: this.fb.array([
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required),
        this.fb.control('', Validators.required)
      ]),
      correctAns: ['', Validators.required],
      Explaination: ['']
    });
  }

  addQuestion() {
    this.questionsArray.push(this.newQuestion());
  }

  removeQuestion(i: number) {
    this.questionsArray.removeAt(i);
  }

  getOptions(questionIndex: number) {
    return this.questionsArray.at(questionIndex).get('options') as FormArray;
  }

  upload() {
    if (!this.quizForm.valid) {
      alert("Please fill all required fields!");
      return;
    }
    this.qs.uploadQuestions(this.quizForm.value).subscribe({
      next: () => {
        alert("Uploaded Successfully!")
        this.quizForm.reset()
      },
      error: () => alert("Upload Failed")
    });
    console.log(this.quizForm.value)
  }
}
