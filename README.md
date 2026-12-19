# TaskFlow

Application de gestion de tâches (Angular 22, standalone, Signals).

## Lancer le projet

```bash
npm install
ng serve          # http://localhost:4200
ng test           # tests (Vitest)
ng build          # build de production -> dist/
```

## Fonctionnalités

- CRUD des tâches : créer, consulter, modifier, supprimer
- Recherche par titre, filtre par priorité, filtre terminées / non terminées
- Priorité (low / medium / high) et date limite (mise en évidence des retards)
- États `loading` / `error` avec bouton « Réessayer »
- Confirmation de suppression dans une modale réutilisable

## Notions du cours utilisées

| Notion | Où |
|---|---|
| Components standalone, composition | `components/*` |
| Interpolation, property / event binding | `header`, `task-card` |
| `@if` / `@for` / `@empty` | `task-list.html` |
| Pipes (`date`, `uppercase`) | `task-card.html` |
| Interface `Task`, union littérale | `models/task.model.ts` |
| Signals, `computed()` | `task-list.ts` |
| `input()` / `output()` | `task-card.ts` |
| `[(ngModel)]` sur un signal | `task-list.html` |
| `ng-content` (modale) | `modal/` |
| Service + `inject()` | `services/task.service.ts` |
| Routing, `:id`, lazy loading, `**` | `app.routes.ts` |
| Reactive Forms + validation | `task-form/` |
| HttpClient + Observables + `finalize` | `task.service.ts`, `task-list.ts` |
| Tests | `*.spec.ts` |

## API

Le service appelle `/api/tasks` (GET, POST, PATCH, DELETE), conformément au contrat
du cours. En l'absence de serveur Symfony, `fake-backend.interceptor.ts` simule cette
API avec le `localStorage`. Pour utiliser un vrai backend, retirer l'intercepteur de
`app.config.ts`.
