import { Component, computed, signal } from '@angular/core';

import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';
import { UiCardComponent } from '../../shared/components/ui-card/ui-card.component';
import { UiAlertComponent } from '../../shared/components/ui-alert/ui-alert.component';
import { UiModalComponent } from '../../shared/components/ui-modal/ui-modal.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { UiAccordionComponent } from '../../shared/components/ui-accordion/ui-accordion.component';
import { UiTabsComponent } from '../../shared/components/ui-tabs/ui-tabs.component';
import { UiDropdownComponent } from '../../shared/components/ui-dropdown/ui-dropdown.component';
import { UiPaginationComponent } from '../../shared/components/ui-pagination/ui-pagination.component';

import {
  DataTableComponent,
  TableColumn,
} from '../../shared/components/data-table/data-table.component';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
    UiButtonComponent,
    UiCardComponent,
    UiAlertComponent,
    UiModalComponent,
    ConfirmDialogComponent,
    PageHeaderComponent,
    UiAccordionComponent,
    UiTabsComponent,
    UiDropdownComponent,
    UiPaginationComponent,
    DataTableComponent,
  ],

  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  // Modal and confirmation state
  showModal = signal(false);
  showConfirm = signal(false);

  // Alert message
  successMessage = signal('');

  // Filter and pagination
  selectedCategory = signal('All');
  currentPage = signal(1);

  // Product data
  products = signal<Product[]>([
    {
      id: 1,
      name: 'Laptop',
      category: 'Electronics',
      price: 55000,
      quantity: 10,
    },
    {
      id: 2,
      name: 'Mobile',
      category: 'Electronics',
      price: 25000,
      quantity: 20,
    },
    {
      id: 3,
      name: 'Chair',
      category: 'Furniture',
      price: 5000,
      quantity: 15,
    },
    {
      id: 4,
      name: 'Table',
      category: 'Furniture',
      price: 8000,
      quantity: 8,
    },
    {
      id: 5,
      name: 'Shirt',
      category: 'Clothing',
      price: 1000,
      quantity: 30,
    },
    {
      id: 6,
      name: 'Monitor',
      category: 'Electronics',
      price: 12000,
      quantity: 12,
    },
  ]);

  // Table columns
  columns: TableColumn[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Product Name' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price' },
    { key: 'quantity', label: 'Quantity' },
  ];

  // Total quantity
  totalQuantity = computed(() =>
    this.products().reduce((sum, product) => sum + product.quantity, 0),
  );

  // Total product value
  totalValue = computed(() =>
    this.products().reduce(
      (sum, product) => sum + product.price * product.quantity,
      0,
    ),
  );

  // Category filter
  filteredProducts = computed(() => {
    const category = this.selectedCategory();

    return category === 'All'
      ? this.products()
      : this.products().filter((product) => product.category === category);
  });

  // Pagination
  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * 5;

    return this.filteredProducts().slice(start, start + 5);
  });

  // Change category
  changeCategory(category: string) {
    this.selectedCategory.set(category);

    this.currentPage.set(1);
  }

  // Add product
  addProduct(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;

    const formData = new FormData(form);

    const newProduct: Product = {
      id: Math.max(0, ...this.products().map((product) => product.id)) + 1,

      name: String(formData.get('name') ?? ''),

      category: String(formData.get('category') ?? ''),

      price: Number(formData.get('price')),

      quantity: Number(formData.get('quantity')),
    };

    this.products.update((items) => [...items, newProduct]);

    this.showModal.set(false);

    this.successMessage.set('Product added successfully!');

    this.currentPage.set(Math.ceil(this.filteredProducts().length / 5));

    form.reset();
  }

  // Delete product
  deleteProduct() {
    // Demo: delete the last product
    this.products.update((items) => items.slice(0, -1));

    this.showConfirm.set(false);

    this.successMessage.set('Product deleted successfully!');
  }
}
