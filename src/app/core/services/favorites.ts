import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly ids = signal<number[]>([]);

  readonly count = computed(() => this.ids().length);

  isFavorite(projectId: number): boolean {
    return this.ids().includes(projectId);
  }

  toggle(projectId: number): void {
    this.ids.update(list =>
      list.includes(projectId) ? list.filter(id => id !== projectId) : [...list, projectId]
    );
  }
}
