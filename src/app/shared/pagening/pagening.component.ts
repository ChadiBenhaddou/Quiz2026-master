import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagening',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pagening.component.html',
  styleUrl: './pagening.component.css'
})
export class PageningComponent {

  @Input() page: number = 0;
  @Input() totalItems: number = 0;
  @Input() allowBack: boolean = true;
  @Input() showPager: boolean = true;

  @Output()
  notif: EventEmitter<number> = new EventEmitter<number>();

  send(page: number) {
    if (page >= 0 && page < this.totalItems) {
      this.page = page;
      this.notif.emit(this.page);
    }
  }
}
