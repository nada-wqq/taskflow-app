import { DatePipe } from '@angular/common';
import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { PRIORITY_LABELS, Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { Modal } from '../modal/modal';

@Component({
  selector: 'app-task-detail',
  imports: [DatePipe, RouterLink, Modal],
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.scss',
})
export class TaskDetail implements OnInit {
  private taskService = inject(TaskService);
  private router = inject(Router);

  // Valeur du paramètre :id de la route
  id = input.required<string>();

  task = signal<Task | null>(null);
  loading = signal(false);
  error = signal('');
  confirmOpen = signal(false);

  priorityLabel = computed(() => {
    const t = this.task();
    return t ? PRIORITY_LABELS[t.priority] : '';
  });

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set('');

    this.taskService
      .getTask(Number(this.id()))
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: task => this.task.set(task),
        error: () => this.error.set('Tâche introuvable.'),
      });
  }

  toggle() {
    const t = this.task();
    if (!t) return;
    this.taskService
      .updateTask(t.id, { completed: !t.completed })
      .subscribe(updated => this.task.set(updated));
  }

  remove() {
    const t = this.task();
    if (!t) return;
    this.taskService.deleteTask(t.id).subscribe(() => this.router.navigate(['/tasks']));
  }
}
