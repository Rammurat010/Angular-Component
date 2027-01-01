import { Component, input, output, computed } from '@angular/core';

@Component({
  selector: 'app-ui-pagination',
  standalone: true,
  template: `
    <div class="pagination">
      <button
        [disabled]="currentPage() <= 1"
        (click)="pageChange.emit(currentPage() - 1)"
      >
        Previous
      </button>

      <span>Page {{ currentPage() }} of {{ totalPages() }}</span>

      <button
        [disabled]="currentPage() >= totalPages()"
        (click)="pageChange.emit(currentPage() + 1)"
      >
        Next
      </button>
    </div>
  `,
  styles: [
    `
      .pagination {
        display: flex;
        align-items: center;
        gap: 15px;
        margin: 20px 0;
      }
      button {
        padding: 8px 15px;
        cursor: pointer;
        border: none;
        background: #2563eb;
        color: white;
        border-radius: 5px;
      }
      button:disabled {
        background: #94a3b8;
        cursor: not-allowed;
      }
    `,
  ],
})
export class UiPaginationComponent {
  currentPage = input(1);
  totalItems = input(0);
  pageSize = input(5);

  pageChange = output<number>();

  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.totalItems() / this.pageSize())),
  );
}
