import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-ui-button',
  standalone: true,
  templateUrl: './ui-button.component.html',
  styleUrl: './ui-button.component.css',
})
export class UiButtonComponent {
  // Button variant
  variant = input<'primary' | 'secondary' | 'danger' | 'success'>('primary');

  // Button type
  type = input<'button' | 'submit' | 'reset'>('button');

  // Disabled property
  disabled = input(false);

  // Click event
  clicked = output<void>();
}
