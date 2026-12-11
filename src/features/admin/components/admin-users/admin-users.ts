import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserService } from '../../../../app/core/services/user.service';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a routerLink="/admin" class="text-sm font-medium text-indigo-700 hover:underline">← Tableau de bord</a>
    <h2 class="mb-4 mt-2 text-2xl font-bold text-slate-900">Gestion des utilisateurs</h2>
    <div class="overflow-x-auto rounded-2xl border border-white/60 bg-white/55 backdrop-blur-xl">
      <table class="w-full text-left text-sm">
        <thead class="text-xs uppercase text-slate-500">
          <tr><th class="p-3">Nom</th><th class="p-3">E-mail</th><th class="p-3">Rôle</th><th class="p-3">Actif</th></tr>
        </thead>
        <tbody>
          @for (u of users(); track u.id) {
            <tr class="border-t border-white/70">
              <td class="p-3 font-medium text-slate-900">{{ u.name }}</td>
              <td class="p-3">{{ u.email }}</td>
              <td class="p-3">{{ u.role }}</td>
              <td class="p-3">{{ u.active ? 'Oui' : 'Non' }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class AdminUsers {
  users = inject(UserService).users;

  constructor() {
    inject(UserService).load();
  }
}
