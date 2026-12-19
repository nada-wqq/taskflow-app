import { Component, output } from '@angular/core';

/** Fenêtre modale réutilisable : le titre et le contenu sont projetés (ng-content). */
@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
})
export class Modal {
  closed = output<void>();

  close() {
    this.closed.emit();
  }
}
