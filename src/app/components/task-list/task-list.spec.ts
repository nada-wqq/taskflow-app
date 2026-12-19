import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { TaskList } from './task-list';

const TASKS: Task[] = [
  { id: 1, title: 'Lire le cours', completed: true, priority: 'high' },
  { id: 2, title: 'Installer le CLI', completed: false, priority: 'low' },
  { id: 3, title: 'Créer le projet', completed: false, priority: 'high' },
];

function setup(getTasks: () => unknown) {
  TestBed.configureTestingModule({
    imports: [TaskList],
    providers: [
      provideRouter([]),
      { provide: TaskService, useValue: { getTasks } },
    ],
  });
  return TestBed.createComponent(TaskList).componentInstance;
}

describe('TaskList', () => {
  it('charge les tâches au démarrage', () => {
    const component = setup(() => of(TASKS));
    component.ngOnInit();
    expect(component.tasks().length).toBe(3);
    expect(component.loading()).toBe(false);
  });

  it('filtre par texte (insensible à la casse)', () => {
    const component = setup(() => of(TASKS));
    component.ngOnInit();
    component.query.set('LIRE');
    expect(component.filteredTasks().map(t => t.id)).toEqual([1]);
  });

  it('filtre par priorité', () => {
    const component = setup(() => of(TASKS));
    component.ngOnInit();
    component.priority.set('high');
    expect(component.filteredTasks().map(t => t.id)).toEqual([1, 3]);
  });

  it('masque les tâches terminées', () => {
    const component = setup(() => of(TASKS));
    component.ngOnInit();
    component.showCompleted.set(false);
    expect(component.filteredTasks().map(t => t.id)).toEqual([2, 3]);
  });

  it('affiche un message d’erreur si le chargement échoue', () => {
    const component = setup(() => throwError(() => new Error('boom')));
    component.ngOnInit();
    expect(component.error()).toContain('Échec');
    expect(component.loading()).toBe(false);
  });
});
