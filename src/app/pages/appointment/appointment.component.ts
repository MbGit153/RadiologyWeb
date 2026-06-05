import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MEDICAL_IMAGE_ASSETS } from '../../shared/medical-images';

@Component({
  selector: 'app-appointment',
  standalone: true,
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule
  ]
})
export class AppointmentComponent {
  appointmentForm = this.fb.group({
    fullName: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern('^[0-9+\\- ]{7,18}$')]],
    email: ['', [Validators.required, Validators.email]],
    date: [null, Validators.required],
    time: ['', Validators.required],
    department: ['', Validators.required],
    doctor: ['', Validators.required],
    message: ['']
  });

  departments = ['MRI Scan', 'CT Scan', 'Ultrasound', 'X-Ray', 'Mammography', 'PET CT'];
  doctors = ['Dr. Ethan Brooks', 'Dr. Olivia Park', 'Dr. Mia Chen', 'Dr. Lucas Hart'];

  heroImage = MEDICAL_IMAGE_ASSETS.appointmentHero;

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar, private dialogRef?: MatDialogRef<AppointmentComponent>) {}

  submit() {
    if (this.appointmentForm.valid) {
      this.snackBar.open('Appointment request sent successfully!', 'Close', { duration: 4000 });
      this.appointmentForm.reset();
    } else {
      this.snackBar.open('Please complete all required fields.', 'Close', { duration: 4000 });
    }
  }

  close() {
    if (this.dialogRef) {
      this.dialogRef.close();
    }
  }
}
