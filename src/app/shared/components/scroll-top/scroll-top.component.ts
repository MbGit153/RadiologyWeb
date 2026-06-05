import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-scroll-top',
  standalone: true,
  templateUrl: './scroll-top.component.html',
  styleUrls: ['./scroll-top.component.css'],
  imports: [CommonModule]
})
export class ScrollTopComponent {
  @Output() scrollUp = new EventEmitter<void>();
}
