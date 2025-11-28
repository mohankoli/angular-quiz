import { Component, inject, input } from '@angular/core';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-quiz-answer',
  imports: [],
templateUrl: './quiz-answer.html',
  styleUrl: './quiz-answer.css',
})
export class QuizAnswer {

  quizService = inject(QuizService);

  // answerText = input.required<string>();
  // answerIndex = input.required<number>();

}
