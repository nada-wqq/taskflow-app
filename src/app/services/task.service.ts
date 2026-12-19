import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { NewTask, Task } from '../models/task.model';

/**
 * Le service centralise tous les appels à l'API des tâches.
 * Les composants ne parlent jamais directement à HttpClient.
 */
@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = '/api/tasks';

  getTasks() {
    return this.http.get<Task[]>(this.apiUrl);
  }

  getTask(id: number) {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  createTask(task: NewTask) {
    return this.http.post<Task>(this.apiUrl, task);
  }

  updateTask(id: number, changes: Partial<NewTask>) {
    return this.http.patch<Task>(`${this.apiUrl}/${id}`, changes);
  }

  deleteTask(id: number) {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
