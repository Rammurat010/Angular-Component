import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ui-tabs',
  standalone: true,
  imports: [],
  templateUrl: './ui-tabs.component.html',
  styleUrl: './ui-tabs.component.css',
})
export class UiTabsComponent {
  activeTab = signal(0);

  changeTab(index: number) {
    this.activeTab.set(index);
  }
}
