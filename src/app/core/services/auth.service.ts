import { Injectable, signal } from '@angular/core';

/** Authentification SIMULÉE : un simple signal. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly isAdmin = signal(false);

  toggle(): void {
    this.isAdmin.update(v => !v);
  }
}
