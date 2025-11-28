import { Component, inject, signal, computed, effect } from '@angular/core';
import { QuizAnswer } from '../quiz-answer/quiz-answer';
import { QuizService } from '../../services/quiz.service';

@Component({
  selector: 'app-quiz-question',
  imports: [QuizAnswer],
  templateUrl: './quiz-question.html',
  styleUrl: './quiz-question.css',
})
export class QuizQuestion {

  QuizService = inject(QuizService);

  //local variables problem is not updating
//   name = 'Mohan';
//   message = `Hello, ${this.name}`;

//  // update local varible using signal
//   singleName = signal('Mohan');
//   singleMessage = computed(() => `Hello, ${this.singleName()}`);

//   setName () {
//     this.name = 'Angular';
//     this.singleName.set('Angular');
//   }

//    logEfferct = effect(() => {
//     console.log(`Name changed to: ${this.singleName()}`);
//   });

}
