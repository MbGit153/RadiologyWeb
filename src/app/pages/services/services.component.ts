import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

interface ServiceCard {
  title: string;
  icon: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css'],
  imports: [CommonModule]
})
export class ServicesComponent {
  serviceCards: ServiceCard[] = [
    { title: 'MRI Scan', icon: 'memory', image: MEDICAL_IMAGE_ASSETS.services.mri, description: 'Detailed magnetic imaging for soft tissue and neurological exams.' },
    { title: 'CT Scan', icon: 'camera', image: MEDICAL_IMAGE_ASSETS.services.ct, description: 'High-speed computed tomography for rapid diagnostics.' },
    { title: 'PET CT', icon: 'science', image: MEDICAL_IMAGE_ASSETS.services.pet, description: 'Combined evaluation of structure and metabolic function.' },
    { title: 'Digital X-Ray', icon: 'healing', image: MEDICAL_IMAGE_ASSETS.services.xray, description: 'Crisp skeletal and chest imaging with minimal exposure.' },
    { title: 'Ultrasound', icon: 'waves', image: MEDICAL_IMAGE_ASSETS.services.ultrasound, description: 'Non-invasive imaging for soft tissue, pregnancy, and organs.' },
    { title: 'Mammography', icon: 'favorite', image: MEDICAL_IMAGE_ASSETS.services.mammography, description: 'Sensitive breast screening with expert radiology review.' },
    { title: 'Bone Density Scan', icon: 'fitness_center', image: MEDICAL_IMAGE_ASSETS.services.boneDensity, description: 'Bone health analysis for osteoporosis and stability assessment.' },
    { title: 'Interventional Radiology', icon: 'medical_services', image: MEDICAL_IMAGE_ASSETS.services.interventional, description: 'Minimally invasive image-guided therapeutic procedures.' },
    { title: 'Color Doppler', icon: 'waves', image: MEDICAL_IMAGE_ASSETS.services.colorDoppler, description: 'Vascular flow imaging to support diagnosis and treatment.' },
    { title: '3D/4D Ultrasound', icon: 'high_quality', image: MEDICAL_IMAGE_ASSETS.services.ultrasound3d, description: 'Dynamic imaging for obstetric and anatomical studies.' }
  ];

  heroImage = MEDICAL_IMAGE_ASSETS.servicesHero;
}
