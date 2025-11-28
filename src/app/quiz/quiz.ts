import { Component } from '@angular/core';
import { QuizQuestion } from './components/quiz-question/quiz-question';

@Component({
  selector: 'app-quiz',
  imports: [QuizQuestion],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
})
export class Quiz {

}
