import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

interface DoctorProfile {
  name: string;
  title: string;
  experience: string;
  specialty: string;
  bio: string;
  image: string;
}

@Component({
  selector: 'app-doctors',
  standalone: true,
  templateUrl: './doctors.component.html',
  styleUrls: ['./doctors.component.css'],
  imports: [CommonModule]
})
export class DoctorsComponent {
  doctors: DoctorProfile[] = [
    { name: 'Dr. Ethan Brooks', title: 'Senior Radiologist', experience: '18 years', specialty: 'Neuro Imaging', bio: 'Exceptional expertise in MRI and neurodiagnostic procedures.', image: MEDICAL_IMAGE_ASSETS.doctors.ethan },
    { name: 'Dr. Olivia Park', title: 'Interventional Radiologist', experience: '14 years', specialty: 'Image-guided therapy', bio: 'Specialist in minimally invasive treatments with real-time imaging.', image: MEDICAL_IMAGE_ASSETS.doctors.olivia },
    { name: 'Dr. Lucas Hart', title: 'Diagnostic Radiologist', experience: '12 years', specialty: 'Body Imaging', bio: 'Focused on deliver precise CT and ultrasound interpretations.', image: MEDICAL_IMAGE_ASSETS.doctors.lucas },
    { name: 'Dr. Mia Chen', title: 'Breast Imaging Specialist', experience: '16 years', specialty: 'Mammography & Ultrasound', bio: 'Providing supportive breast diagnostic care with accuracy.', image: MEDICAL_IMAGE_ASSETS.doctors.mia }
  ];
}
