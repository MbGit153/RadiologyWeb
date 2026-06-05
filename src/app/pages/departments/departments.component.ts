import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

interface Department {
  title: string;
  icon: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-departments',
  standalone: true,
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css'],
  imports: [CommonModule]
})
export class DepartmentsComponent {
  departments: Department[] = [
    { title: 'MRI Department', icon: 'memory', image: MEDICAL_IMAGE_ASSETS.departments.mri, description: 'Advanced MRI suites for precise brain and body scans.' },
    { title: 'CT Scan Department', icon: 'camera', image: MEDICAL_IMAGE_ASSETS.departments.ct, description: 'High-speed CT imaging for emergency and routine diagnostics.' },
    { title: 'Ultrasound Department', icon: 'waves', image: MEDICAL_IMAGE_ASSETS.departments.ultrasound, description: 'Comfortable ultrasound labs for mothers and general screening.' },
    { title: 'X-Ray Department', icon: 'healing', image: MEDICAL_IMAGE_ASSETS.departments.xray, description: 'Digital X-Ray imaging with rapid image access.' },
    { title: 'Mammography Department', icon: 'favorite', image: MEDICAL_IMAGE_ASSETS.departments.mammography, description: 'Sensitive breast imaging for early detection.' },
    { title: 'Nuclear Medicine', icon: 'biotech', image: MEDICAL_IMAGE_ASSETS.departments.nuclear, description: 'Functional imaging to support treatment decisions.' }
  ];
}
