import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProjectService } from '../../../../app/core/services/project';
import { UserService } from '../../../../app/core/services/user.service';
import { Task } from '../../models/models/task.model';
import { ProjectCard } from '../project-card/project-card';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [ProjectCard, RouterLink],
  templateUrl: './project-list.html',
})
export class ProjectList implements OnInit {
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  /** Query param ?q=... lié automatiquement (withComponentInputBinding) */
  q = input<string | undefined>('');
  term = computed(() => (this.q() ?? '').trim().toLowerCase());

  projects = this.projectService.projects;
  users = this.userService.users;
  loading = this.projectService.loading;
  error = this.projectService.error;

  taskFilter = signal<'all' | 'En cours' | 'Terminé'>('all');
  filters: { value: 'all' | 'En cours' | 'Terminé'; label: string }[] = [
    { value: 'all', label: 'Toutes' },
    { value: 'En cours', label: 'En cours' },
    { value: 'Terminé', label: 'Terminées' },
  ];

  filteredProjects = computed(() =>
    this.projects().filter(p => p.name.toLowerCase().includes(this.term())),
  );

  ngOnInit(): void {
    this.projectService.load();
    this.userService.load();
  }

  reload(): void { this.projectService.load(true); }

  /** Écrit la recherche dans l'URL : /projects?q=site */
  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: value || null },   // null = retire le paramètre
      queryParamsHandling: 'merge',
      replaceUrl: true,                    // ne remplit pas l'historique à chaque lettre
    });
  }

  onTaskStatusChange(e: { projectId: number; taskId: number; status: Task['status'] }): void {
    this.projectService.updateTaskStatus(e.projectId, e.taskId, e.status);
  }

  onTaskDelete(e: { projectId: number; taskId: number }): void {
    this.projectService.deleteTask(e.projectId, e.taskId);
  }

  onProjectDelete(id: number): void {
    this.projectService.deleteProject(id);
  }
}
