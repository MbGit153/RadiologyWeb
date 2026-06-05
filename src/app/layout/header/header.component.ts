import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { AppointmentDialogComponent } from '../../pages/appointment/appointment-dialog.component';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [CommonModule, RouterLink, RouterLinkActive, MatButtonModule, MatIconModule, MatToolbarModule, MatSidenavModule, MatDialogModule, SidebarComponent, AppointmentDialogComponent]
})
export class HeaderComponent {
  menuOpen = false;
  constructor(private dialog: MatDialog) {}

  openAppointment() {
    this.dialog.open(AppointmentDialogComponent, {
      width: 'min(680px, 95vw)',
      maxHeight: 'calc(100vh - 48px)',
      panelClass: 'appointment-dialog',
      autoFocus: false,
      position: { top: '24px' }
    });
  }
}
