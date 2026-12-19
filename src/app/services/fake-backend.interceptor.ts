import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
  HttpResponse,
} from '@angular/common/http';
import { Observable, delay, of, throwError } from 'rxjs';
import { NewTask, Task } from '../models/task.model';

/**
 * Faux serveur : simule l'API REST /api/tasks (contrat Symfony du cours)
 * en stockant les données dans le localStorage du navigateur.
 * Pour brancher un vrai backend, il suffit de retirer cet intercepteur
 * de app.config.ts.
 */
const STORAGE_KEY = 'taskflow.tasks';
const LATENCY_MS = 400;

const SEED: Task[] = [
  { id: 1, title: 'Lire le cours Angular', completed: true, priority: 'high', dueDate: '2026-11-05' },
  { id: 2, title: 'Installer Angular CLI', completed: true, priority: 'medium' },
  { id: 3, title: 'Créer le projet TaskFlow', completed: false, priority: 'high', dueDate: '2026-11-09' },
  { id: 4, title: 'Écrire les tests du service', completed: false, priority: 'low' },
];

function load(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Task[]) : [...SEED];
  } catch {
    return [...SEED];
  }
}

function save(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // stockage indisponible : on garde juste la version en mémoire
  }
}

function ok<T>(body: T, status = 200): Observable<HttpEvent<T>> {
  return of(new HttpResponse<T>({ status, body })).pipe(delay(LATENCY_MS));
}

function fail(status: number, message: string): Observable<never> {
  return throwError(
    () => new HttpErrorResponse({ status, statusText: message, error: { message } }),
  ).pipe(delay(LATENCY_MS)) as Observable<never>;
}

export const fakeBackendInterceptor: HttpInterceptorFn = (req, next) => {
  const match = req.url.match(/^\/api\/tasks(?:\/(\d+))?$/);
  if (!match) {
    return next(req);
  }

  const id = match[1] ? Number(match[1]) : null;
  const tasks = load();

  // GET /api/tasks
  if (req.method === 'GET' && id === null) {
    return ok(tasks);
  }

  // POST /api/tasks
  if (req.method === 'POST' && id === null) {
    const body = req.body as NewTask;
    if (!body?.title || body.title.trim().length < 3) {
      return fail(422, 'Titre invalide');
    }
    const created: Task = { ...body, id: Math.max(0, ...tasks.map(t => t.id)) + 1 };
    save([...tasks, created]);
    return ok(created, 201);
  }

  // Les routes suivantes exigent un id
  if (id !== null) {
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) {
      return fail(404, 'Tâche introuvable');
    }

    if (req.method === 'GET') {
      return ok(tasks[index]);
    }

    if (req.method === 'PATCH') {
      const updated: Task = { ...tasks[index], ...(req.body as Partial<NewTask>) };
      const next = [...tasks];
      next[index] = updated;
      save(next);
      return ok(updated);
    }

    if (req.method === 'DELETE') {
      save(tasks.filter(t => t.id !== id));
      return ok<null>(null, 204) as Observable<HttpEvent<unknown>>;
    }
  }

  return fail(405, 'Méthode non autorisée');
};
