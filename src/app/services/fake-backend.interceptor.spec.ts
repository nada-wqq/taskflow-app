import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { fakeBackendInterceptor } from './fake-backend.interceptor';
import { TaskService } from './task.service';

describe('Faux backend (CRUD complet)', () => {
  let service: TaskService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([fakeBackendInterceptor]))],
    });
    service = TestBed.inject(TaskService);
  });

  it('liste, crée, modifie puis supprime une tâche', async () => {
    const initial = await firstValueFrom(service.getTasks());
    expect(initial.length).toBeGreaterThan(0);

    const created = await firstValueFrom(
      service.createTask({ title: 'Nouvelle tâche', completed: false, priority: 'low' }),
    );
    expect(created.id).toBeGreaterThan(0);

    const updated = await firstValueFrom(service.updateTask(created.id, { completed: true }));
    expect(updated.completed).toBe(true);

    await firstValueFrom(service.deleteTask(created.id));
    const after = await firstValueFrom(service.getTasks());
    expect(after.find(t => t.id === created.id)).toBeUndefined();
  });

  it('refuse un titre trop court (422)', async () => {
    await expect(
      firstValueFrom(service.createTask({ title: 'a', completed: false, priority: 'low' })),
    ).rejects.toMatchObject({ status: 422 });
  });

  it('renvoie 404 pour une tâche inexistante', async () => {
    await expect(firstValueFrom(service.getTask(9999))).rejects.toMatchObject({ status: 404 });
  });
});
