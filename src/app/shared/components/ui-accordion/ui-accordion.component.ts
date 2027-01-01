import { Component, signal, input } from '@angular/core';

@Component({
  selector: 'app-ui-accordion',
  standalone: true,
  template: `
    <div class="accordion">
      <button class="heading" (click)="toggle()">
        {{ title() }}
        <span>{{ expanded() ? '−' : '+' }}</span>
      </button>

      @if (expanded()) {
        <div class="content">
          <ng-content></ng-content>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .accordion {
        border: 1px solid #ddd;
        border-radius: 6px;
        margin: 10px 0;
      }
      .heading {
        width: 100%;
        display: flex;
        justify-content: space-between;
        padding: 15px;
        border: none;
        background: #f1f5f9;
        cursor: pointer;
        font-weight: bold;
      }
      .content {
        padding: 15px;
      }
    `,
  ],
})
export class UiAccordionComponent {
  title = input('Accordion');
  expanded = signal(false);

  toggle() {
    this.expanded.update((value) => !value);
  }
}
