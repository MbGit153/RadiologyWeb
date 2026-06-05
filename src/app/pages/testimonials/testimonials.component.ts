import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

interface Testimonial {
  name: string;
  title: string;
  rating: number;
  quote: string;
  image: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css'],
  imports: [CommonModule]
})
export class TestimonialsComponent {
  testimonials: Testimonial[] = [
    { name: 'Mia Johnson', title: 'Patient', rating: 5, quote: 'The team made every scan comfortable and explained every result thoroughly.', image: MEDICAL_IMAGE_ASSETS.testimonials.mia },
    { name: 'Samuel Clarke', title: 'Patient', rating: 5, quote: 'The appointment experience was seamless and the imaging was accurate and fast.', image: MEDICAL_IMAGE_ASSETS.testimonials.samuel },
    { name: 'Ava Thompson', title: 'Patient', rating: 5, quote: 'The staff helped me feel safe during my MRI and the follow-up was excellent.', image: MEDICAL_IMAGE_ASSETS.testimonials.ava }
  ];
}
