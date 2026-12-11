import { CanDeactivateFn } from '@angular/router';

/** Tout composant protégé doit exposer cette méthode. */
export interface CanLeave {
  hasUnsavedChanges(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<CanLeave> = component =>
  !component.hasUnsavedChanges() ||
  confirm('Vous avez des modifications non enregistrées. Quitter cette page ?');
