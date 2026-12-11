import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../../../app/core/services/project';
import { FavoritesService } from '../../../../app/core/services/favorites';

@Component({
  selector: 'app-favorites-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2 class="mb-5 text-2xl font-bold tracking-tight text-slate-900">Mes favoris</h2>
    <ul class="space-y-3">
      @for (p of favoriteProjects(); track p.id) {
        <li class="flex items-center justify-between rounded-2xl border border-white/60 bg-white/55 p-4 backdrop-blur-xl">
          <a [routerLink]="['/projects', p.id]" class="font-semibold text-indigo-700 hover:underline">{{ p.name }}</a>
          <button type="button" (click)="favorites.toggle(p.id)" aria-label="Retirer des favoris"
                  class="text-xl text-amber-500">★</button>
        </li>
      } @empty {
        <li class="rounded-2xl border border-dashed border-slate-300 bg-white/40 p-8 text-center italic text-slate-500">
          Aucun favori pour le moment.
        </li>
      }
    </ul>
  `,
})
export class FavoritesPage {
  private projectService = inject(ProjectService);
  favorites = inject(FavoritesService);

  favoriteProjects = computed(() =>
    this.projectService.projects().filter(p => this.favorites.isFavorite(p.id)),
  );

  constructor() {
    this.projectService.load();
  }
}
