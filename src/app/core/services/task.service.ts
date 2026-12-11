import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { Project } from '../../../features/projects/models/models/project.model';
import { Task, TaskDraft } from '../../../features/projects/models/models/task.model';
import { ProjectService } from './project';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private projectService = inject(ProjectService);

  addTask(projectId: number, data: TaskDraft): Observable<Project> {
    return this.projectService.getProjects().pipe(
      switchMap(all => {
        const project = all.find(p => p.id === projectId);
        if (!project) return throwError(() => new Error('Projet introuvable.'));
        const task: Task = { ...data, id: this.nextId(all) };
        return this.projectService.updateProject(projectId, { tasks: [...project.tasks, task] });
      }),
      catchError(err => this.friendly(err)),
    );
  }

  updateTask(id: number, data: TaskDraft): Observable<Project> {
    return this.projectService.getProjects().pipe(
      switchMap(all => {
        const project = all.find(p => p.tasks.some(t => t.id === id));
        if (!project) return throwError(() => new Error('Tâche introuvable.'));
        return this.projectService.updateProject(project.id, {
          tasks: project.tasks.map(t => (t.id === id ? { ...data, id } : t)),
        });
      }),
      catchError(err => this.friendly(err)),
    );
  }

  private nextId(all: Project[]): number {
    return Math.max(0, ...all.flatMap(p => p.tasks.map(t => t.id))) + 1;
  }

  private friendly(err: unknown) {
    return throwError(() =>
      err instanceof HttpErrorResponse ? new Error('Le serveur ne répond pas.') : err,
    );
  }
}
