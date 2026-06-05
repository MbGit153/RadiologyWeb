import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-appointment-dialog',
  standalone: true,
  templateUrl: './appointment-dialog.component.html',
  styleUrls: ['./appointment-dialog.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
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
export class AppointmentDialogComponent {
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

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<AppointmentDialogComponent>
  ) {}

  submit() {
    if (this.appointmentForm.valid) {
      this.snackBar.open('Appointment request sent successfully!', 'Close', { duration: 4000 });
      this.appointmentForm.reset();
      this.dialogRef.close();
    } else {
      this.snackBar.open('Please complete all required fields.', 'Close', { duration: 4000 });
    }
  }

  close() {
    this.dialogRef.close();
  }
}
