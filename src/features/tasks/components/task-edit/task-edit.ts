import { Component, inject, input, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { combineLatest, map, switchMap } from 'rxjs';
import { TaskDraft } from '../../../projects/models/models/task.model';
import { ProjectService } from '../../../../app/core/services/project';
import { TaskService } from '../../../../app/core/services/task.service';
import { NotificationService } from '../../../../app/core/services/notification.service';
import { TaskForm } from '../task-form/task-form';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [TaskForm],
  template: `
    <section class="rounded-3xl border border-white/60 bg-white/55 p-6 shadow-xl backdrop-blur-xl">
      <h3 class="mb-4 text-lg font-bold text-slate-900">Modifier la tâche</h3>
      @if (task() === undefined) {
        <p class="text-slate-500">Chargement…</p>
      } @else if (task() === null) {
        <p class="text-red-600">Cette tâche n'existe pas.</p>
      } @else {
        <app-task-form [task]="task()!" [saving]="saving()" (save)="onSave($event)" (cancel)="back()" />
      }
    </section>
  `,
})
export class TaskEdit {
  private projectService = inject(ProjectService);
  private taskService = inject(TaskService);
  private notifications = inject(NotificationService);
  private router = inject(Router);

  id = input.required<string>();       // id du projet (hérité)
  taskId = input.required<string>();   // id de la tâche
  saving = signal(false);

  /** undefined = chargement, null = introuvable */
  task = toSignal(
    combineLatest([toObservable(this.id), toObservable(this.taskId)]).pipe(
      switchMap(([id, taskId]) =>
        this.projectService.getProjectById(Number(id)).pipe(
          map(p => p.tasks.find(t => t.id === Number(taskId)) ?? null),
        ),
      ),
    ),
  );

  onSave(value: TaskDraft): void {
    this.saving.set(true);
    this.taskService.updateTask(Number(this.taskId()), value).subscribe({
      next: () => {
        this.notifications.success('Tâche modifiée avec succès.');
        this.back();
      },
      error: (err: Error) => {
        this.saving.set(false);
        this.notifications.error(err.message);
      },
    });
  }

  back(): void {
    this.router.navigate(['/projects', this.id()]);
  }
}
