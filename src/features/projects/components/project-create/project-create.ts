import { Component, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ProjectDraft } from '../../models/models/project.model';
import { ProjectService } from '../../../../app/core/services/project';
import { NotificationService } from '../../../../app/core/services/notification.service';
import { CanLeave } from '../../../../app/core/guards/unsaved-changes.guard';
import { ProjectForm } from '../project-form/project-form';

@Component({
  selector: 'app-project-create',
  standalone: true,
  imports: [ProjectForm],
  template: `
    <section class="mx-auto max-w-2xl rounded-3xl border border-white/60 bg-white/55 p-6 shadow-xl backdrop-blur-xl">
      <h2 class="mb-4 text-xl font-bold text-slate-900">Nouveau projet</h2>
      <app-project-form [saving]="saving()" (save)="onSave($event)" (cancel)="cancel()" />
    </section>
  `,
})
export class ProjectCreate implements CanLeave {
  private projectService = inject(ProjectService);
  private notifications = inject(NotificationService);
  private router = inject(Router);

  private form = viewChild(ProjectForm);
  private saved = false;
  saving = signal(false);

  hasUnsavedChanges(): boolean {
    return !this.saved && (this.form()?.isDirty() ?? false);
  }

  onSave(value: ProjectDraft): void {
    this.saving.set(true);
    this.projectService.addProject(value).subscribe({
      next: created => {
        this.saved = true;   // évite la boîte de confirmation du guard
        this.notifications.success('Projet ajouté avec succès.');
        this.router.navigate(['/projects', created.id]);
      },
      error: (err: Error) => {
        this.saving.set(false);
        this.notifications.error(err.message);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/projects']);
  }
}
