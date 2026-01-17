import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './task-filter.component.html'
})
export class TaskFilterComponent {
  @Input() filter!: string;
  @Output() filterChange = new EventEmitter<string>();

  setFilter(value: string) {
    this.filterChange.emit(value);
  }
}
