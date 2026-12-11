import { Service, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../../../features/projects/models/models/user.model';

@Service()
export class UserService {
  private http = inject(HttpClient);
  private readonly url = 'http://localhost:3000/users';

  readonly id = Math.random().toString(36).slice(2, 8);
  constructor() { console.log('[UserService] créé, id =', this.id); }

  readonly users = signal<User[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  private loaded = false;

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.url);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.url}/${id}`);
  }

  load(force = false): void {
    if (this.loaded && !force) return;
    this.loading.set(true);
    this.error.set(null);
    this.getUsers().subscribe({
      next: users => { this.users.set(users); this.loaded = true; this.loading.set(false); },
      error: () => { this.error.set('Impossible de charger les utilisateurs.'); this.loading.set(false); },
    });
  }
}
