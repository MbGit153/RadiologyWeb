import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  imports: [CommonModule]
})
export class AboutComponent {
  timeline: TimelineItem[] = [
    { year: '2001', title: 'Founded', description: 'RadiaCare opened its doors delivering modern diagnostic imaging services.' },
    { year: '2010', title: 'Innovation', description: 'Expanded our radiology suite with MRI and CT state-of-the-art technology.' },
    { year: '2018', title: 'Growth', description: 'Launched specialized departments and patient-first care programs.' },
    { year: '2025', title: 'Leadership', description: 'Recognized as a leading diagnostic center in radiology excellence.' }
  ];

  heroImage = MEDICAL_IMAGE_ASSETS.aboutHero;
  teamPhotos = MEDICAL_IMAGE_ASSETS.aboutTeam;
}
