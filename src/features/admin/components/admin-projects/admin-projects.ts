import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../../../app/core/services/project';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a routerLink="/admin" class="text-sm font-medium text-indigo-700 hover:underline">← Tableau de bord</a>
    <h2 class="mb-4 mt-2 text-2xl font-bold text-slate-900">Gestion des projets</h2>
    <div class="overflow-x-auto rounded-2xl border border-white/60 bg-white/55 backdrop-blur-xl">
      <table class="w-full text-left text-sm">
        <thead class="text-xs uppercase text-slate-500">
          <tr><th class="p-3">Nom</th><th class="p-3">Statut</th><th class="p-3">Tâches</th><th class="p-3"></th></tr>
        </thead>
        <tbody>
          @for (p of projects(); track p.id) {
            <tr class="border-t border-white/70">
              <td class="p-3 font-medium text-slate-900">{{ p.name }}</td>
              <td class="p-3">{{ p.status }}</td>
              <td class="p-3">{{ p.tasks.length }}</td>
              <td class="p-3 text-right">
                <a [routerLink]="['/projects', p.id, 'edit']" class="font-semibold text-indigo-700 hover:underline">Modifier</a>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class AdminProjects {
  projects = inject(ProjectService).projects;

  constructor() {
    inject(ProjectService).load();
  }
}
