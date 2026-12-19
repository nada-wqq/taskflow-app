import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRIORITY_LABELS, Task } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  imports: [DatePipe, UpperCasePipe, RouterLink],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCard {
  // Données qui descendent du parent
  task = input.required<Task>();

  // Événements qui remontent vers le parent
  toggled = output<number>();
  deleted = output<number>();

  priorityLabel = computed(() => PRIORITY_LABELS[this.task().priority]);

  isOverdue = computed(() => {
    const t = this.task();
    const today = new Date().toISOString().slice(0, 10);
    return !!t.dueDate && !t.completed && t.dueDate < today;
  });
}
