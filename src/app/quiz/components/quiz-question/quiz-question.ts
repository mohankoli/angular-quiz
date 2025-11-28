import { Component } from '@angular/core';
import { QuizAnswer } from '../quiz-answer/quiz-answer';

@Component({
  selector: 'app-quiz-question',
  imports: [QuizAnswer],
  templateUrl: './quiz-question.html',
  styleUrl: './quiz-question.css',
})
export class QuizQuestion {

}
