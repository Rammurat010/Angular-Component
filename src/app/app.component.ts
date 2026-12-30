import { Component, signal } from '@angular/core';

import { UiButtonComponent } from './shared/components/ui-button/ui-button.component';
import { UiCardComponent } from './shared/components/ui-card/ui-card.component';
import { UiAlertComponent } from './shared/components/ui-alert/ui-alert.component';
import { UiModalComponent } from './shared/components/ui-modal/ui-modal.component';
import { ConfirmDialogComponent } from './shared/components/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [
    UiButtonComponent,
    UiCardComponent,
    UiAlertComponent,
    UiModalComponent,
    ConfirmDialogComponent,
  ],

  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // Alert States
  showSuccess = signal(true);
  showError = signal(true);
  showWarning = signal(true);
  showInfo = signal(true);

  // Modal State
  showModal = signal(false);

  // Confirmation Dialog State
  showConfirm = signal(false);

  // Alert Methods
  resetAlerts() {
    this.showSuccess.set(true);
    this.showError.set(true);
    this.showWarning.set(true);
    this.showInfo.set(true);
  }

  // Modal Methods
  openModal() {
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

  saveProduct() {
    alert('Product saved successfully!');
    this.closeModal();
  }

  // Confirmation Dialog Methods
  openConfirm() {
    this.showConfirm.set(true);
  }

  cancelDelete() {
    this.showConfirm.set(false);
  }

  confirmDelete() {
    this.showConfirm.set(false);
    alert('Delete confirmed!');
  }
}
