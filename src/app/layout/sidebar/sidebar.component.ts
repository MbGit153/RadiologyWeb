import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AppointmentDialogComponent } from '../../pages/appointment/appointment-dialog.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  imports: [CommonModule, MatIconModule, MatButtonModule, MatDialogModule, RouterLink, RouterLinkActive, AppointmentDialogComponent]
})
export class SidebarComponent {
  @Input() open = false;
  @Output() closeSidebar = new EventEmitter<void>();
  constructor(private dialog: MatDialog) {}

  openAppointment() {
    this.dialog.open(AppointmentDialogComponent, {
      width: 'min(680px, 95vw)',
      maxHeight: 'calc(100vh - 48px)',
      panelClass: 'appointment-dialog',
      autoFocus: false,
      position: { top: '24px' }
    });
    this.closeSidebar.emit();
  }
}
