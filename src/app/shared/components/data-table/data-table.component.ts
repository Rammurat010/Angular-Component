import { Component, input } from '@angular/core';

export interface TableColumn {
  key: string;
  label: string;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  template: `
    <table>
      <thead>
        <tr>
          @for (column of columns(); track column.key) {
            <th>{{ column.label }}</th>
          }
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        @for (row of data(); track row['id']) {
          <tr>
            @for (column of columns(); track column.key) {
              <td>{{ row[column.key] }}</td>
            }

            <td>
              <ng-content select="[table-actions]"></ng-content>
            </td>
          </tr>
        } @empty {
          <tr>
            <td [attr.colspan]="columns().length + 1">No records found.</td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: [
    `
      table {
        width: 100%;
        border-collapse: collapse;
        background: white;
      }
      th,
      td {
        border: 1px solid #ddd;
        padding: 12px;
        text-align: left;
      }
      th {
        background: #e2e8f0;
      }
    `,
  ],
})
export class DataTableComponent {
  columns = input<TableColumn[]>([]);
  data = input<Record<string, any>[]>([]);
}
