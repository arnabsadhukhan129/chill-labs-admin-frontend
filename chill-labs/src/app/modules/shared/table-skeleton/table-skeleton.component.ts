import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-table-skeleton',
  templateUrl: './table-skeleton.component.html',
  styleUrls: ['./table-skeleton.component.css']
})
export class TableSkeletonComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() color = 'border-t-blue-600';

  get spinnerSize() {
    return {
      sm: 'h-6 w-6 border-2',
      md: 'h-12 w-12 border-4',
      lg: 'h-16 w-16 border-4'
    }[this.size];
  }
}