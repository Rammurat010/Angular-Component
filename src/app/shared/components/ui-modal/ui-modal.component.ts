import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-ui-modal',
  standalone: true,
  imports: [],
  templateUrl: './ui-modal.component.html',
  styleUrl: './ui-modal.component.css',
})
export class UiModalComponent {
  // Parent se data receive
  open = input(false);

  title = input('Modal Title');

  width = input('500px');

  // Child se parent ko event send
  close = output<void>();
}
