import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatCardModule, MatSnackBarModule]
})
export class ContactComponent {
  contactForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.pattern('^[0-9+\\- ]{7,18}$')]],
    subject: ['', Validators.required],
    message: ['', Validators.required]
  });

  heroImage = MEDICAL_IMAGE_ASSETS.contactHero;

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar) {}

  submit() {
    if (this.contactForm.valid) {
      this.snackBar.open('Your message was sent successfully!', 'Close', { duration: 4000 });
      this.contactForm.reset();
    } else {
      this.snackBar.open('Please fill in all required fields.', 'Close', { duration: 4000 });
    }
  }
}
