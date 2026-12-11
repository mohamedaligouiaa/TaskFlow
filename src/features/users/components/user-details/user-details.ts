import { Component, computed, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { EMPTY, catchError, switchMap } from 'rxjs';
import { UserService } from '../../../../app/core/services/user.service';
import { ProjectService } from '../../../../app/core/services/project';
import { InitialsPipe } from '../../../../app/shared/pipes/initials-pipe';

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [RouterLink, InitialsPipe],
  template: `
    <a routerLink="/users" class="text-sm font-medium text-indigo-700 hover:underline">← Retour aux utilisateurs</a>

    @if (user(); as u) {
      <section class="mt-4 space-y-5 rounded-3xl border border-white/60 bg-white/55 p-6 shadow-xl backdrop-blur-xl">
        <div class="flex items-center gap-4">
          <div class="grid h-16 w-16 place-items-center rounded-full bg-indigo-500 text-xl font-bold text-white shadow-md">
            {{ u.name | initials }}
          </div>
          <div>
            <h2 class="text-xl font-bold text-slate-900">{{ u.name }}</h2>
            <p class="text-sm text-slate-500">{{ u.email }}</p>
            <p class="mt-1 text-xs">
              <span class="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">{{ u.role }}</span>
              <span class="ml-2" [class]="u.active ? 'text-emerald-600' : 'text-slate-400'">
                {{ u.active ? '● Actif' : '○ Inactif' }}
              </span>
            </p>
          </div>
        </div>

        <div>
          <h3 class="mb-2 font-semibold text-slate-900">Tâches assignées ({{ assigned().length }})</h3>
          <ul class="space-y-2 text-sm">
            @for (a of assigned(); track a.task.id) {
              <li class="rounded-xl bg-white/60 p-3 ring-1 ring-white/70">
                <a [routerLink]="['/projects', a.projectId]" class="font-semibold text-indigo-700 hover:underline">
                  {{ a.projectName }}
                </a>
                · {{ a.task.title }} <span class="text-slate-400">({{ a.task.status }})</span>
              </li>
            } @empty {
              <li class="italic text-slate-400">Aucune tâche assignée.</li>
            }
          </ul>
        </div>
      </section>
    } @else {
      <p class="mt-4 text-slate-500">Chargement…</p>
    }
  `,
})
export class UserDetails {
  private userService = inject(UserService);
  private projectService = inject(ProjectService);
  private router = inject(Router);

  id = input.required<string>();

  user = toSignal(
    toObservable(this.id).pipe(
      switchMap(id =>
        this.userService.getUserById(Number(id)).pipe(
          catchError(() => {
            this.router.navigate(['/404']);
            return EMPTY;
          }),
        ),
      ),
    ),
  );

  assigned = computed(() => {
    const u = this.user();
    if (!u) return [];
    return this.projectService.projects().flatMap(p =>
      p.tasks
        .filter(t => t.assigneeId === u.id)
        .map(task => ({ projectId: p.id, projectName: p.name, task })),
    );
  });

  constructor() {
    this.projectService.load();
  }
}
