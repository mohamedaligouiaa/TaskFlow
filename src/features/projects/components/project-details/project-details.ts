import { Component, computed, inject, input, linkedSignal } from '@angular/core';
import { CurrencyPipe, DatePipe, PercentPipe } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Project } from '../../models/models/project.model';
import { Task } from '../../models/models/task.model';
import { ProjectService } from '../../../../app/core/services/project';
import { UserService } from '../../../../app/core/services/user.service';
import { NotificationService } from '../../../../app/core/services/notification.service';
import { TaskList } from '../../../tasks/components/task-list/task-list';


@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [RouterLink, RouterOutlet, DatePipe, CurrencyPipe, PercentPipe, TaskList],
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  private notifications = inject(NotificationService);

  /** Fourni par projectResolver (withComponentInputBinding lie les données résolues aux inputs) */
  project = input.required<Project>();

  /** Copie locale, resynchronisée à chaque rechargement du resolver */
  current = linkedSignal(() => this.project());



  users = this.userService.users;

  doneCount = computed(() => this.current().tasks.filter(t => t.status === 'Terminé').length);
  progress = computed(() => {
    const total = this.current().tasks.length;
    return total === 0 ? 0 : this.doneCount() / total;
  });

  constructor() {
    this.userService.load();
  }

  onTaskStatusChange(e: { taskId: number; status: Task['status'] }): void {
    this.patchTasks(tasks => tasks.map(t => (t.id === e.taskId ? { ...t, status: e.status } : t)));
  }

  onTaskDelete(taskId: number): void {
    this.patchTasks(tasks => tasks.filter(t => t.id !== taskId));
  }



  private patchTasks(change: (tasks: Task[]) => Task[]): void {
    const p = this.current();
    this.projectService.updateProject(p.id, { tasks: change(p.tasks) }).subscribe({
      next: updated => this.current.set(updated),
      error: (err: Error) => this.notifications.error(err.message),
    });
  }
}
