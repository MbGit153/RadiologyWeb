import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { trigger, transition, style, animate, query, group } from '@angular/animations';
import AOS from 'aos';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';
import { ScrollTopComponent } from './shared/components/scroll-top/scroll-top.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent, ScrollTopComponent],
  animations: [
    trigger('routeAnimation', [
      transition(':enter', []),
      transition('* <=> *', [
        query(':enter, :leave', [style({ position: 'absolute', width: '100%' })], { optional: true }),
        query(':enter', [style({ opacity: 0, transform: 'translateY(24px)' })], { optional: true }),
        group([
          query(':leave', [animate('320ms ease', style({ opacity: 0, transform: 'translateY(-20px)' }))], { optional: true }),
          query(':enter', [animate('420ms ease', style({ opacity: 1, transform: 'translateY(0)' }))], { optional: true })
        ])
      ])
    ])
  ]
})
export class AppComponent implements OnInit {
  showScrollTop = false;

  ngOnInit() {
    AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.showScrollTop = window.pageYOffset > 360;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
