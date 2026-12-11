import { Routes } from '@angular/router';
import { ProjectList } from '../features/projects/components/project-list/project-list';
import { ProjectCreate } from '../features/projects/components/project-create/project-create';
import { ProjectEdit } from '../features/projects/components/project-edit/project-edit';
import { ProjectDetails } from '../features/projects/components/project-details/project-details';
import { TaskCreate } from '../features/tasks/components/task-create/task-create';
import { TaskEdit } from '../features/tasks/components/task-edit/task-edit';
import { UserList } from '../features/projects/components/user-list/user-list';
import { UserDetails } from '../features/users/components/user-details/user-details';
import { FavoritesPage } from '../features/favorites/components/favorites-page/favorites-page';
import { NotFound } from './shared/components/not-found/not-found';
import { projectResolver } from '../features/projects/resolvers/project.resolver';
import { adminGuard } from './core/guards/admin.guard';
import { unsavedChangesGuard } from './core/guards/unsaved-changes.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'projects', pathMatch: 'full' },
  { path: 'projects', component: ProjectList },

  // Les routes fixes AVANT les routes dynamiques : sinon « new » serait pris pour un :id
  { path: 'projects/new', component: ProjectCreate, canDeactivate: [unsavedChangesGuard] },
  { path: 'projects/:id/edit', component: ProjectEdit, canDeactivate: [unsavedChangesGuard] },
  {
    path: 'projects/:id',
    component: ProjectDetails,
    resolve: { project: projectResolver },   // Partie 6.6
    runGuardsAndResolvers: 'always',          // Partie 6.7
    children: [
      { path: 'tasks/new', component: TaskCreate },
      { path: 'tasks/:taskId/edit', component: TaskEdit },
    ],
  },

  { path: 'users', component: UserList },
  { path: 'users/:id', component: UserDetails },
  { path: 'favorites', component: FavoritesPage },

  {
    path: 'admin',
    canActivate: [adminGuard],
    loadChildren: () => import('../features/admin/admin.routes').then(m => m.ADMIN_ROUTES),
  },

  { path: '**', component: NotFound },   // TOUJOURS en dernier
];
