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
  template: `
    <div class="dashboard">
      <!-- Page Header -->
      <app-page-header
        title="Product Management Dashboard"
        subtitle="Manage your products from one place"
      >
        <app-ui-button (clicked)="showModal.set(true)">
          Add Product
        </app-ui-button>
      </app-page-header>

      <!-- Alerts -->
      @if (successMessage()) {
        <app-ui-alert type="success" (closed)="successMessage.set('')">
          {{ successMessage() }}
        </app-ui-alert>
      }

      <!-- Statistics Cards -->
      <div class="cards">
        <app-ui-card>
          <div card-header><h3>Total Products</h3></div>
          <h2>{{ products().length }}</h2>
        </app-ui-card>

        <app-ui-card>
          <div card-header><h3>Total Quantity</h3></div>
          <h2>{{ totalQuantity() }}</h2>
        </app-ui-card>

        <app-ui-card>
          <div card-header><h3>Total Value</h3></div>
          <h2>₹{{ totalValue() }}</h2>
        </app-ui-card>
      </div>

      <!-- Product Table -->
      <app-ui-card>
        <div card-header>
          <h2>Product List</h2>
        </div>

        <app-ui-dropdown
          [options]="['All', 'Electronics', 'Furniture', 'Clothing']"
          [value]="selectedCategory()"
          (valueChange)="changeCategory($event)"
        />

        <app-data-table [columns]="columns" [data]="paginatedProducts()">
          <div table-actions>
            <app-ui-button variant="danger" (clicked)="showConfirm.set(true)">
              Delete
            </app-ui-button>
          </div>
        </app-data-table>

        <app-ui-pagination
          [currentPage]="currentPage()"
          [totalItems]="filteredProducts().length"
          [pageSize]="5"
          (pageChange)="currentPage.set($event)"
        />
      </app-ui-card>

      <!-- Modal -->
      <app-ui-modal
        [open]="showModal()"
        title="Add New Product"
        (close)="showModal.set(false)"
      >
        <form (submit)="addProduct($event)">
          <label>Product Name</label>
          <input name="name" required placeholder="Enter product name" />

          <label>Category</label>
          <select name="category">
            <option>Electronics</option>
            <option>Furniture</option>
            <option>Clothing</option>
          </select>

          <label>Price</label>
          <input name="price" type="number" min="0.01" step="0.01" required />

          <label>Quantity</label>
          <input name="quantity" type="number" min="0" required />

          <div modal-footer>
            <app-ui-button type="submit" variant="success">
              Save Product
            </app-ui-button>

            <app-ui-button variant="secondary" (clicked)="showModal.set(false)">
              Cancel
            </app-ui-button>
          </div>
        </form>
      </app-ui-modal>

      <!-- Confirmation Dialog -->
      <app-confirm-dialog
        [open]="showConfirm()"
        title="Delete Product"
        (confirmed)="deleteProduct()"
        (cancel)="showConfirm.set(false)"
      >
        Are you sure you want to delete the selected product?
      </app-confirm-dialog>

      <!-- Accordion -->
      <app-ui-accordion title="Dashboard Information">
        <p>This dashboard uses reusable Angular components.</p>
        <p>Each component can be reused in different feature modules.</p>
      </app-ui-accordion>

      <!-- Tabs -->
      <app-ui-tabs>
        <div tab-overview>
          <h3>Overview</h3>
          <p>Welcome to your product dashboard.</p>
        </div>

        <div tab-details>
          <h3>Product Details</h3>
          <p>Total products: {{ products().length }}</p>
        </div>

        <div tab-settings>
          <h3>Settings</h3>
          <p>Dashboard configuration.</p>
        </div>
      </app-ui-tabs>
    </div>
  `,
})
export class DashboardComponent {
  showModal = signal(false);
  showConfirm = signal(false);

  successMessage = signal('');

  selectedCategory = signal('All');

  currentPage = signal(1);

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
    { id: 3, name: 'Chair', category: 'Furniture', price: 5000, quantity: 15 },
    { id: 4, name: 'Table', category: 'Furniture', price: 8000, quantity: 8 },
    { id: 5, name: 'Shirt', category: 'Clothing', price: 1000, quantity: 30 },
    {
      id: 6,
      name: 'Monitor',
      category: 'Electronics',
      price: 12000,
      quantity: 12,
    },
  ]);

  columns: TableColumn[] = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Product Name' },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price' },
    { key: 'quantity', label: 'Quantity' },
  ];

  totalQuantity = computed(() =>
    this.products().reduce((sum, product) => sum + product.quantity, 0),
  );

  totalValue = computed(() =>
    this.products().reduce(
      (sum, product) => sum + product.price * product.quantity,
      0,
    ),
  );

  filteredProducts = computed(() => {
    const category = this.selectedCategory();

    return category === 'All'
      ? this.products()
      : this.products().filter((product) => product.category === category);
  });

  paginatedProducts = computed(() => {
    const start = (this.currentPage() - 1) * 5;

    return this.filteredProducts().slice(start, start + 5);
  });

  changeCategory(category: string) {
    this.selectedCategory.set(category);
    this.currentPage.set(1);
  }

  addProduct(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const newProduct: Product = {
      id: Math.max(0, ...this.products().map((p) => p.id)) + 1,
      name: String(formData.get('name') ?? ''),
      category: String(formData.get('category') ?? ''),
      price: Number(formData.get('price')),
      quantity: Number(formData.get('quantity')),
    };

    this.products.update((items) => [...items, newProduct]);

    this.showModal.set(false);
    this.successMessage.set('Product added successfully!');
    this.currentPage.set(Math.ceil(this.filteredProducts().length / 5));
  }

  deleteProduct() {
    // Demo: delete the last product.
    this.products.update((items) => items.slice(0, -1));

    this.showConfirm.set(false);
    this.successMessage.set('Product deleted successfully!');
  }
}
