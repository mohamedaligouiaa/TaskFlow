import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="mx-auto max-w-md rounded-3xl border border-white/60 bg-white/55 p-10 text-center shadow-xl backdrop-blur-xl">
      <p class="text-6xl font-extrabold text-indigo-600">404</p>
      <h2 class="mt-3 text-xl font-bold text-slate-900">Page introuvable</h2>
      <p class="mt-1 text-sm text-slate-500">La page que vous cherchez n'existe pas ou a été déplacée.</p>
      <a routerLink="/projects"
         class="mt-6 inline-flex min-h-10 items-center rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 hover:bg-indigo-700">
        Retour aux projets
      </a>
    </section>
  `,
})
export class NotFound {}
