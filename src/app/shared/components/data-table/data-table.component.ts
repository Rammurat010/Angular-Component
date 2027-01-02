import { Component, input } from '@angular/core';

export interface TableColumn {
  key: string;
  label: string;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css',
})
export class DataTableComponent {
  // Table columns
  columns = input<TableColumn[]>([]);

  // Table data
  data = input<Record<string, any>[]>([]);
}
