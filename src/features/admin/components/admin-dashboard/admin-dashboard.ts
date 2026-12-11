import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../../../app/core/services/project';
import { UserService } from '../../../../app/core/services/user.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2 class="mb-5 text-2xl font-bold tracking-tight text-slate-900">Administration</h2>
    <div class="grid gap-4 sm:grid-cols-2">
      <a routerLink="/admin/projects" class="rounded-3xl border border-white/60 bg-white/55 p-6 shadow-xl backdrop-blur-xl transition hover:-translate-y-1">
        <p class="text-4xl font-extrabold text-indigo-600">{{ projectCount() }}</p>
        <p class="mt-1 font-semibold text-slate-800">Projets →</p>
      </a>
      <a routerLink="/admin/users" class="rounded-3xl border border-white/60 bg-white/55 p-6 shadow-xl backdrop-blur-xl transition hover:-translate-y-1">
        <p class="text-4xl font-extrabold text-fuchsia-600">{{ userCount() }}</p>
        <p class="mt-1 font-semibold text-slate-800">Utilisateurs →</p>
      </a>
    </div>
  `,
})
export class AdminDashboard {
  private projectService = inject(ProjectService);
  private userService = inject(UserService);

  projectCount = computed(() => this.projectService.projects().length);
  userCount = computed(() => this.userService.users().length);

  constructor() {
    this.projectService.load();
    this.userService.load();
  }
}
