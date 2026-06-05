import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

interface ServiceCard {
  title: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [CommonModule, RouterLink]
})
export class HomeComponent {
  services: ServiceCard[] = [
    { title: 'MRI Scan', icon: 'memory', description: 'High-resolution imaging for soft tissue detail.' },
    { title: 'CT Scan', icon: 'camera', description: 'Advanced cross-sectional body scanning for precision.' },
    { title: 'Ultrasound', icon: 'waves', description: 'Safe and accurate imaging for internal organs.' },
    { title: 'X-Ray', icon: 'healing', description: 'Fast diagnostic imaging for bones and lungs.' }
  ];

  stats = [
    { value: '18K+', label: 'Patients Served' },
    { value: '32K+', label: 'Scans Completed' },
    { value: '45+', label: 'Expert Doctors' },
    { value: '25 Years', label: 'Experience' }
  ];

  features = [
    { title: 'Expert Radiologists', description: 'Board-certified specialists with patient-focused care.' },
    { title: 'Latest Technology', description: 'State-of-the-art equipment for accurate results.' },
    { title: 'Accurate Reports', description: 'Fast, data-driven findings with clear summaries.' },
    { title: 'Patient Care', description: 'Gentle care with personalized guidance at every step.' }
  ];

  heroImage = MEDICAL_IMAGE_ASSETS.homeHero;
  heroPreviewImage = MEDICAL_IMAGE_ASSETS.homePreview;
}
