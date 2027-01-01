import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ui-tabs',
  standalone: true,
  template: `
    <div class="tabs">
      <div class="tab-buttons">
        <button (click)="activeTab.set(0)" [class.active]="activeTab() === 0">
          Overview
        </button>

        <button (click)="activeTab.set(1)" [class.active]="activeTab() === 1">
          Details
        </button>

        <button (click)="activeTab.set(2)" [class.active]="activeTab() === 2">
          Settings
        </button>
      </div>

      <div class="tab-content">
        @switch (activeTab()) {
          @case (0) {
            <ng-content select="[tab-overview]"></ng-content>
          }
          @case (1) {
            <ng-content select="[tab-details]"></ng-content>
          }
          @case (2) {
            <ng-content select="[tab-settings]"></ng-content>
          }
        }
      </div>
    </div>
  `,
  styles: [
    `
      .tab-buttons {
        display: flex;
        gap: 8px;
        border-bottom: 1px solid #ddd;
      }
      button {
        padding: 12px 18px;
        border: none;
        cursor: pointer;
        background: #eee;
      }
      button.active {
        background: #2563eb;
        color: white;
      }
      .tab-content {
        padding: 20px 0;
      }
    `,
  ],
})
export class UiTabsComponent {
  activeTab = signal(0);
}
