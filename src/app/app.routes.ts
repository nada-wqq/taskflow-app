import { Routes } from '@angular/router';

// Chaque page est chargée à la demande (lazy loading)
export const routes: Routes = [
  {
    path: 'tasks',
    loadComponent: () => import('./components/task-list/task-list').then(m => m.TaskList),
  },
  {
    path: 'tasks/new',
    loadComponent: () => import('./components/task-form/task-form').then(m => m.TaskForm),
  },
  {
    path: 'tasks/:id/edit',
    loadComponent: () => import('./components/task-form/task-form').then(m => m.TaskForm),
  },
  {
    path: 'tasks/:id',
    loadComponent: () => import('./components/task-detail/task-detail').then(m => m.TaskDetail),
  },
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  {
    path: '**',
    loadComponent: () => import('./components/not-found/not-found').then(m => m.NotFound),
  },
];
