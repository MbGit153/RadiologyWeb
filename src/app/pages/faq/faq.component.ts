import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css'],
  imports: [CommonModule, MatExpansionModule]
})
export class FaqComponent {
  faqs: FaqItem[] = [
    { question: 'How should I prepare for an MRI?', answer: 'Arrive with comfortable clothing, remove metal objects, and follow any fasting instructions if required by your physician.' },
    { question: 'What is the CT scan procedure like?', answer: 'You will lie on a table while the scanner captures cross-sectional images. The exam is fast and non-invasive.' },
    { question: 'What instructions apply for ultrasound tests?', answer: 'Depending on the study, you may need a full bladder or to fast before the appointment for clear imaging.' },
    { question: 'When will I receive my report?', answer: 'Reports are usually available within 24-48 hours after your scan and are prepared by our radiologists.' },
    { question: 'Do you support insurance coverage?', answer: 'We accept many major insurance plans and offer support to help verify coverage before your visit.' },
    { question: 'How can I book an appointment?', answer: 'Use our appointment page form or call our care team to schedule a convenient scan time.' }
  ];

  heroImage = MEDICAL_IMAGE_ASSETS.faqHero;
}
