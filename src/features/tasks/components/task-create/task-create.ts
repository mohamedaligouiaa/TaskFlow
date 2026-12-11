import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TaskDraft } from '../../../projects/models/models/task.model';
import { TaskService } from '../../../../app/core/services/task.service';
import { NotificationService } from '../../../../app/core/services/notification.service';
import { TaskForm } from '../task-form/task-form';

@Component({
  selector: 'app-task-create',
  standalone: true,
  imports: [TaskForm],
  template: `
    <section class="rounded-3xl border border-white/60 bg-white/55 p-6 shadow-xl backdrop-blur-xl">
      <h3 class="mb-4 text-lg font-bold text-slate-900">Nouvelle tâche</h3>
      <app-task-form [saving]="saving()" (save)="onSave($event)" (cancel)="back()" />
    </section>
  `,
})
export class TaskCreate {
  private taskService = inject(TaskService);
  private notifications = inject(NotificationService);
  private router = inject(Router);

  /** id du projet, hérité de la route parente (paramsInheritanceStrategy: 'always') */
  id = input.required<string>();
  saving = signal(false);

  onSave(value: TaskDraft): void {
    this.saving.set(true);
    this.taskService.addTask(Number(this.id()), value).subscribe({
      next: () => {
        this.notifications.success('Tâche ajoutée avec succès.');
        this.back();
      },
      error: (err: Error) => {
        this.saving.set(false);
        this.notifications.error(err.message);
      },
    });
  }

  back(): void {
    this.router.navigate(['/projects', this.id()]);   // Partie 3.7
  }
}
