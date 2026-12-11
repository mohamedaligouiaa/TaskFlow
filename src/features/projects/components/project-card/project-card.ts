import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  UpperCasePipe, DatePipe, CurrencyPipe, PercentPipe, DecimalPipe, KeyValuePipe, NgStyle,
} from '@angular/common';
import { Project } from '../../models/models/project.model';
import { Task } from '../../models/models/task.model';
import { User } from '../../models/models/user.model';
import { TaskList } from '../../../tasks/components/task-list/task-list';
import { FavoritesService } from '../../../../app/core/services/favorites';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [
    UpperCasePipe, DatePipe, CurrencyPipe, PercentPipe, DecimalPipe, KeyValuePipe, NgStyle,
    TaskList, RouterLink,
  ],
  templateUrl: './project-card.html',
})
export class ProjectCard {
  favorites = inject(FavoritesService);

  project = input.required<Project>();
  users = input<User[]>([]);
  showAssignee = input(true);
  taskFilter = input<'all' | 'En cours' | 'Terminé'>('all');

  projectDelete = output<number>();
  taskStatusChange = output<{ projectId: number; taskId: number; status: Task['status'] }>();
  taskDelete = output<{ projectId: number; taskId: number }>();

  visibleTasks = computed(() =>
    this.taskFilter() === 'all'
      ? this.project().tasks
      : this.project().tasks.filter(t => t.status === this.taskFilter()),
  );
  doneCount = computed(() => this.project().tasks.filter(t => t.status === 'Terminé').length);
  completionRate = computed(() => {
    const total = this.project().tasks.length;
    return total === 0 ? 0 : this.doneCount() / total;
  });
  averageCost = computed(() => {
    const total = this.project().tasks.length;
    return total === 0 ? 0 : this.project().budget / total;
  });
  tasksByPriority = computed(() => {
    const result: Record<string, number> = { Basse: 0, Haute: 0, Moyenne: 0 };
    for (const t of this.project().tasks) result[t.priority]++;
    return result;
  });
  barColor = computed(() => {
    const pct = this.completionRate() * 100;
    if (pct < 34) return '#ef4444';
    if (pct <= 66) return '#f59e0b';
    return '#22c55e';
  });

  onTaskStatusChange(e: { taskId: number; status: Task['status'] }): void {
    this.taskStatusChange.emit({ projectId: this.project().id, ...e });
  }

  onTaskDelete(taskId: number): void {
    this.taskDelete.emit({ projectId: this.project().id, taskId });
  }

  toggleFavorite(event: Event): void {
    event.preventDefault();
    this.favorites.toggle(this.project().id);
  }

  deleteProject(event: Event): void {
    event.preventDefault();
    this.projectDelete.emit(this.project().id);
  }
}
