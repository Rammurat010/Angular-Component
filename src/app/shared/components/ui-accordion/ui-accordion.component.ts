import { Component, signal, input } from '@angular/core';

@Component({
  selector: 'app-ui-accordion',
  standalone: true,
  imports: [],
  templateUrl: './ui-accordion.component.html',
  styleUrl: './ui-accordion.component.css',
})
export class UiAccordionComponent {
  // Parent component se title receive karega
  title = input('Accordion');

  // Accordion ki default state
  expanded = signal(false);

  // Accordion open / close
  toggle() {
    this.expanded.update((value) => !value);
  }
}
