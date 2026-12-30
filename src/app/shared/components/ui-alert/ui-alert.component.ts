import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-ui-alert',
  standalone: true,

  templateUrl: './ui-alert.component.html',
  styleUrl: './ui-alert.component.css',
})
export class UiAlertComponent {
  // Alert Type
  type = input<'success' | 'error' | 'warning' | 'info'>('info');

  // Alert Title
  title = input('Notification');

  // Show Close Button
  dismissible = input(true);

  // Close Event
  closed = output<void>();
}
