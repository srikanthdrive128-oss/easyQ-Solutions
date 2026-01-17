import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule, MatInputModule, MatButtonModule, MatCardModule],
  templateUrl: './task-form.component.html'
})
export class TaskFormComponent {
  title = '';
  description = '';

  @Output() add = new EventEmitter<any>();

  submit() {
    if (!this.title.trim()) return;

    this.add.emit({
      id: Date.now(),
      title: this.title,
      description: this.description,
      completed: false
    });

    this.title = '';
    this.description = '';
  }
}
