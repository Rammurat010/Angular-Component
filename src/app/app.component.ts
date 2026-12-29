import { Component } from '@angular/core';

import { UiButtonComponent } from './shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [UiButtonComponent],

  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  save() {
    alert('Save Button Clicked!');
  }

  delete() {
    alert('Delete Button Clicked!');
  }
}
