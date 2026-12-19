import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Priority } from '../../models/task.model';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm implements OnInit {
  private taskService = inject(TaskService);
  private router = inject(Router);

  // Paramètre de route :id (absent en création), lié via withComponentInputBinding()
  id = input<string>();

  saving = signal(false);
  error = signal('');
  loading = signal(false);

  form = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    priority: new FormControl<Priority>('medium', { nonNullable: true }),
    dueDate: new FormControl('', { nonNullable: true }),
    completed: new FormControl(false, { nonNullable: true }),
  });

  get isEdit() {
    return this.id() !== undefined;
  }

  ngOnInit() {
    const id = this.id();
    if (id === undefined) return;

    this.loading.set(true);
    this.taskService.getTask(Number(id)).subscribe({
      next: task => {
        this.form.patchValue({
          title: task.title,
          priority: task.priority,
          dueDate: task.dueDate ?? '',
          completed: task.completed,
        });
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Tâche introuvable.');
        this.loading.set(false);
      },
    });
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { title, priority, dueDate, completed } = this.form.getRawValue();
    const payload = {
      title: title.trim(),
      priority,
      completed,
      ...(dueDate ? { dueDate } : {}),
    };

    this.saving.set(true);
    this.error.set('');

    const request = this.isEdit
      ? this.taskService.updateTask(Number(this.id()), payload)
      : this.taskService.createTask(payload);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.router.navigate(['/tasks']);
      },
      error: () => {
        this.saving.set(false);
        this.error.set("Échec de l'enregistrement. Réessayez.");
      },
    });
  }
}
