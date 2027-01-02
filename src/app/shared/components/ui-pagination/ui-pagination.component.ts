import { Component, input, output, computed } from '@angular/core';

@Component({
  selector: 'app-ui-pagination',
  standalone: true,
  templateUrl: './ui-pagination.component.html',
  styleUrl: './ui-pagination.component.css',
})
export class UiPaginationComponent {
  // Current selected page
  currentPage = input(1);

  // Total records
  totalItems = input(0);

  // Records per page
  pageSize = input(5);

  // Send selected page to parent
  pageChange = output<number>();

  // Calculate total pages
  totalPages = computed(() => {
    const size = this.pageSize();

    if (size <= 0) {
      return 1;
    }

    return Math.max(1, Math.ceil(this.totalItems() / size));
  });

  // Previous page
  previousPage() {
    if (this.currentPage() > 1) {
      this.pageChange.emit(this.currentPage() - 1);
    }
  }

  // Next page
  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.pageChange.emit(this.currentPage() + 1);
    }
  }
}
