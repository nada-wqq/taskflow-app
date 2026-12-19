import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="nf">
      <h1>404</h1>
      <p>Cette page n'existe pas.</p>
      <a class="btn primary" routerLink="/tasks">Retour aux tâches</a>
    </div>
  `,
  styles: `
    .nf { text-align: center; padding: 3rem 0; }
    h1 { font-size: 4rem; margin: 0; color: var(--primary); }
  `,
})
export class NotFound {}
