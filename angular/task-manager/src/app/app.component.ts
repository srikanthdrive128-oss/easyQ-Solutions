import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskFilterComponent } from './components/task-filter/task-filter.component';

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskListComponent, TaskFilterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  tasks: Task[] = [];
  filter = 'All';

  addTask(task: Task) {
    this.tasks.push(task);
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  toggleTask(id: number) {
    this.tasks = this.tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
  }

  get filteredTasks() {
    if (this.filter === 'Completed') return this.tasks.filter(t => t.completed);
    if (this.filter === 'Pending') return this.tasks.filter(t => !t.completed);
    return this.tasks;
  }
}
