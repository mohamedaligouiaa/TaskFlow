import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { Project, ProjectDraft } from '../../../features/projects/models/models/project.model';
import { Task } from '../../../features/projects/models/models/task.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/projects';

  readonly id = Math.random().toString(36).slice(2, 8);
  constructor() { console.log('[ProjectService] créé, id =', this.id); }

  private readonly _projects = signal<Project[]>([]);
  readonly projects = this._projects.asReadonly();
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  private loaded = false;

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.url);
  }

  load(force = false): void {
    if (this.loaded && !force) return;
    this.loading.set(true);
    this.error.set(null);
    this.getProjects().subscribe({
      next: projects => { this._projects.set(projects); this.loaded = true; this.loading.set(false); },
      error: () => { this.error.set('Impossible de charger les projets. Le serveur est-il lancé ?'); this.loading.set(false); },
    });
  }

  /** POST : l'id est calculé ici (json-server v1 génèrerait des ids texte) */
  addProject(data: ProjectDraft): Observable<Project> {
    const id = Math.max(0, ...this._projects().map(p => p.id)) + 1;
    const project: Project = { ...data, id, tasks: [] };
    return this.http.post<Project>(this.url, project).pipe(
      tap(created => this._projects.update(list => [...list, created])),
      catchError(() => throwError(() => new Error('Ajout impossible : le serveur ne répond pas.'))),
    );
  }

  /** PATCH : modifie un projet (ou seulement certains champs, ex. { tasks }) */
  updateProject(id: number, changes: Partial<Project>): Observable<Project> {
    return this.http.patch<Project>(`${this.url}/${id}`, changes).pipe(
      tap(updated => this._projects.update(list => list.map(p => (p.id === id ? updated : p)))),
      catchError(() => throwError(() => new Error('Modification impossible : le serveur ne répond pas.'))),
    );
  }

  deleteProject(id: number): void {
    this.http.delete(`${this.url}/${id}`).subscribe({
      next: () => this._projects.update(list => list.filter(p => p.id !== id)),
      error: () => this.error.set('Suppression impossible.'),
    });
  }

  updateTaskStatus(projectId: number, taskId: number, status: Task['status']): void {
    this.patchTasks(projectId, tasks => tasks.map(t => (t.id === taskId ? { ...t, status } : t)));
  }

  deleteTask(projectId: number, taskId: number): void {
    this.patchTasks(projectId, tasks => tasks.filter(t => t.id !== taskId));
  }
  getProjectById(id: number): Observable<Project> {
  return this.http.get<Project>(`${this.url}/${id}`);
}
  private patchTasks(projectId: number, change: (tasks: Task[]) => Task[]): void {
    const project = this._projects().find(p => p.id === projectId);
    if (!project) return;
    this.updateProject(projectId, { tasks: change(project.tasks) }).subscribe({
      error: () => this.error.set('Mise à jour impossible.'),
    });
  }
}
