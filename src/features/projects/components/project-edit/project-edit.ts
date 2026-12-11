import { Component, inject, input, signal, viewChild } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { EMPTY, catchError, switchMap } from 'rxjs';
import { ProjectDraft } from '../../models/models/project.model';
import { ProjectService } from '../../../../app/core/services/project';
import { NotificationService } from '../../../../app/core/services/notification.service';
import { CanLeave } from '../../../../app/core/guards/unsaved-changes.guard';
import { ProjectForm } from '../project-form/project-form';

@Component({
  selector: 'app-project-edit',
  standalone: true,
  imports: [ProjectForm],
  template: `
    <section class="mx-auto max-w-2xl rounded-3xl border border-white/60 bg-white/55 p-6 shadow-xl backdrop-blur-xl">
      <h2 class="mb-4 text-xl font-bold text-slate-900">Modifier le projet</h2>
      @if (project(); as p) {
        <app-project-form [project]="p" [saving]="saving()" (save)="onSave($event)" (cancel)="cancel()" />
      } @else {
        <p class="text-slate-500">Chargement…</p>
      }
    </section>
  `,
})
export class ProjectEdit implements CanLeave {
  private projectService = inject(ProjectService);
  private notifications = inject(NotificationService);
  private router = inject(Router);

  /** Paramètre de l'URL :id, lié automatiquement (withComponentInputBinding) */
  id = input.required<string>();

  /** Recharge le projet chaque fois que l'id de l'URL change */
  project = toSignal(
    toObservable(this.id).pipe(
      switchMap(id =>
        this.projectService.getProjectById(Number(id)).pipe(
          catchError(() => {
            this.router.navigate(['/404']);
            return EMPTY;
          }),
        ),
      ),
    ),
  );

  private form = viewChild(ProjectForm);
  private saved = false;
  saving = signal(false);

  hasUnsavedChanges(): boolean {
    return !this.saved && (this.form()?.isDirty() ?? false);
  }

  onSave(value: ProjectDraft): void {
    this.saving.set(true);
    this.projectService.updateProject(Number(this.id()), value).subscribe({
      next: () => {
        this.saved = true;
        this.notifications.success('Projet modifié avec succès.');
        this.router.navigate(['/projects', this.id()]);
      },
      error: (err: Error) => {
        this.saving.set(false);
        this.notifications.error(err.message);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/projects', this.id()]);
  }
}
