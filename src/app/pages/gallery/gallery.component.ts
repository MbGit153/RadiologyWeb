import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

interface GalleryItem {
  title: string;
  category: string;
  image: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css'],
  imports: [CommonModule]
})
export class GalleryComponent {
  categories = ['Infrastructure', 'MRI', 'CT', 'X-Ray', 'Doctors', 'Reception'];
  selectedCategory = 'Infrastructure';

  gallery: GalleryItem[] = [
    { title: 'Radiology Lobby', category: 'Infrastructure', image: MEDICAL_IMAGE_ASSETS.gallery.lobby },
    { title: 'MRI Suite', category: 'MRI', image: MEDICAL_IMAGE_ASSETS.gallery.mri },
    { title: 'CT Scan Unit', category: 'CT', image: MEDICAL_IMAGE_ASSETS.gallery.ct },
    { title: 'X-Ray Diagnostics', category: 'X-Ray', image: MEDICAL_IMAGE_ASSETS.gallery.xray },
    { title: 'Medical Team', category: 'Doctors', image: MEDICAL_IMAGE_ASSETS.gallery.doctors },
    { title: 'Patient Reception', category: 'Reception', image: MEDICAL_IMAGE_ASSETS.gallery.reception }
  ];

  get filteredGallery() {
    return this.gallery.filter(item => item.category === this.selectedCategory);
  }
}
