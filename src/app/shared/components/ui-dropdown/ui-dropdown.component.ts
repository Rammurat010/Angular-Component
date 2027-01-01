import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-ui-dropdown',
  standalone: true,
  template: `
    <select [value]="value()" (change)="selectOption($event)">
      <option value="">Select Option</option>

      @for (option of options(); track option) {
        <option [value]="option">{{ option }}</option>
      }
    </select>
  `,
  styles: [
    `
      select {
        padding: 10px;
        border: 1px solid #cbd5e1;
        border-radius: 5px;
        width: 100%;
        max-width: 250px;
      }
    `,
  ],
})
export class UiDropdownComponent {
  options = input<string[]>([]);
  value = input('');

  valueChange = output<string>();

  selectOption(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.valueChange.emit(value);
  }
}
