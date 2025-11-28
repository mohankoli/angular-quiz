import { Component, inject } from '@angular/core';
import { QuizQuestion } from './components/quiz-question/quiz-question';
import { QuizService } from './services/quiz.service';

@Component({
  selector: 'app-quiz',
  imports: [QuizQuestion],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
})
export class Quiz {

  quizService = inject(QuizService);

}
