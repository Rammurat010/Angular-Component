import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  template: `
    <div class="header">
      <div>
        <h2>{{ title() }}</h2>
        <p>{{ subtitle() }}</p>
      </div>

      <div class="actions">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [
    `
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 15px;
        margin-bottom: 20px;
      }
      h2 {
        margin: 0;
      }
      p {
        color: #64748b;
        margin-bottom: 0;
      }
    `,
  ],
})
export class PageHeaderComponent {
  title = input('Page Title');
  subtitle = input('');
}
