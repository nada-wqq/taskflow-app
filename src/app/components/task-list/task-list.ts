import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { Priority, Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { Modal } from '../modal/modal';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-task-list',
  imports: [FormsModule, RouterLink, TaskCard, Modal],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
  private taskService = inject(TaskService);

  // État de la page
  tasks = signal<Task[]>([]);
  loading = signal(false);
  error = signal('');

  // Critères de filtre
  query = signal('');
  priority = signal<'all' | Priority>('all');
  showCompleted = signal(true);

  // Tâche en attente de confirmation de suppression
  taskToDelete = signal<Task | null>(null);

  // Liste dérivée : se recalcule toute seule quand un signal change
  filteredTasks = computed(() => {
    const q = this.query().trim().toLowerCase();
    const p = this.priority();
    const showDone = this.showCompleted();

    return this.tasks().filter(
      t =>
        t.title.toLowerCase().includes(q) &&
        (p === 'all' || t.priority === p) &&
        (showDone || !t.completed),
    );
  });

  remaining = computed(() => this.tasks().filter(t => !t.completed).length);

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.loading.set(true);
    this.error.set('');

    this.taskService
      .getTasks()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: tasks => this.tasks.set(tasks),
        error: () => this.error.set('Échec du chargement des tâches.'),
      });
  }

  toggle(id: number) {
    const task = this.tasks().find(t => t.id === id);
    if (!task) return;

    this.taskService.updateTask(id, { completed: !task.completed }).subscribe({
      next: updated =>
        this.tasks.update(items => items.map(t => (t.id === id ? updated : t))),
      error: () => this.error.set('Impossible de modifier la tâche.'),
    });
  }

  askDelete(id: number) {
    this.taskToDelete.set(this.tasks().find(t => t.id === id) ?? null);
  }

  cancelDelete() {
    this.taskToDelete.set(null);
  }

  confirmDelete() {
    const task = this.taskToDelete();
    if (!task) return;

    this.taskService.deleteTask(task.id).subscribe({
      next: () => {
        this.tasks.update(items => items.filter(t => t.id !== task.id));
        this.taskToDelete.set(null);
      },
      error: () => {
        this.error.set('Impossible de supprimer la tâche.');
        this.taskToDelete.set(null);
      },
    });
  }
}
