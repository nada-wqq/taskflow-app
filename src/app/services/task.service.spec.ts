import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { NewTask } from '../models/task.model';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TaskService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('charge les tâches avec GET /api/tasks', () => {
    service.getTasks().subscribe();
    const req = http.expectOne('/api/tasks');
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('crée une tâche via POST avec le bon corps', () => {
    const newTask: NewTask = { title: 'Lire', completed: false, priority: 'medium' };
    service.createTask(newTask).subscribe();

    const req = http.expectOne('/api/tasks');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(newTask);
    req.flush({ id: 1, ...newTask });
  });

  it('modifie une tâche via PATCH /api/tasks/:id', () => {
    service.updateTask(3, { completed: true }).subscribe();
    const req = http.expectOne('/api/tasks/3');
    expect(req.request.method).toBe('PATCH');
    expect(req.request.body).toEqual({ completed: true });
    req.flush({});
  });

  it('supprime une tâche via DELETE /api/tasks/:id', () => {
    service.deleteTask(5).subscribe();
    const req = http.expectOne('/api/tasks/5');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
