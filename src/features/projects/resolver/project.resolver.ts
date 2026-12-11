import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Project } from '../models/models/project.model';
import { ProjectService } from '../../../app/core/services/project';

export const projectResolver: ResolveFn<Project> = route => {
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  return inject(ProjectService).getProjectById(id).pipe(
    // projet introuvable (404 du serveur) → page 404
    catchError(() => of(new RedirectCommand(router.parseUrl('/404')))),
  );
};
