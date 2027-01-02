import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-ui-dropdown',
  standalone: true,
  imports: [],
  templateUrl: './ui-dropdown.component.html',
  styleUrl: './ui-dropdown.component.css',
})
export class UiDropdownComponent {
  // Dropdown options
  options = input<string[]>([]);

  // Selected value
  value = input('');

  // Send selected value to parent
  valueChange = output<string>();

  // Handle dropdown change
  selectOption(event: Event) {
    const value = (event.target as HTMLSelectElement).value;

    this.valueChange.emit(value);
  }
}
