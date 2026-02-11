import { Component, OnInit } from '@angular/core';
import { Quiz } from '../../models/Quiz';
import { qz } from '../../data/d';
import { QuestionComponent } from "../question/question.component";
import { PageningComponent } from "../../shared/pagening/pagening.component";
import { DisplayComponent } from '../../shared/display/display.component';
import { CommonModule } from '@angular/common'; // Import CommonModule for pipes like date

import { ConfigComponent } from '../../base/config/config.component';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [QuestionComponent, PageningComponent, DisplayComponent, CommonModule, ConfigComponent],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css'
})
export class QuizComponent implements OnInit {

  pg: number = 0;
  mode: string = 'quiz';
  quiz: Quiz = new Quiz(qz);

  // Timer properties
  timeLeft: number = 0;
  timerInteval: any;
  displayTime: string = "";

  constructor() { }

  ngOnInit(): void {
    // Shuffle logic
    if (this.quiz.config.shuffleQuestions) {
      this.shuffle(this.quiz.questions);
    }
    if (this.quiz.config.shuffleOptions) {
      this.quiz.questions.forEach(q => this.shuffle(q.options));
    }

    // Timer logic
    if (this.quiz.config.showClock) {
      this.timeLeft = this.quiz.config.duration * 60;
      this.startTimer();
    }
  }

  shuffle(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
  }

  startTimer() {
    this.updateDisplayTime();
    this.timerInteval = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
        this.updateDisplayTime();
      } else {
        clearInterval(this.timerInteval);
        // Optionally auto-submit or notify timeout
        this.mode = 'submit';
      }
    }, 1000);
  }

  updateDisplayTime() {
    const minutes = Math.floor(this.timeLeft / 60);
    const seconds = this.timeLeft % 60;
    this.displayTime = `${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  pad(n: number): string {
    return n < 10 ? '0' + n : n.toString();
  }

  recuper(page: number) {
    console.log("page recu:" + page);
    this.pg = page;
  }

  getdispaly(m: string) {
    console.log("mode recu:   " + m);
    this.mode = m;
  }
}
