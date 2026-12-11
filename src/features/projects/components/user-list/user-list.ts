import { Component, inject, signal } from '@angular/core';
import { ProjectService } from '../../../../app/core/services/project';
import { UserService } from '../../../../app/core/services/user.service';
import { User } from '../../models/models/user.model';
import { UserCard } from '../user-card/user-card';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [UserCard],
  templateUrl: './user-list.html',
})
export class UserList {
  private projectService = inject(ProjectService);
  private userService = inject(UserService);


  projects = this.projectService.projects;
  users = this.userService.users;
  constructor() {
    console.log('UserList → ProjectService id =', this.projectService.id);
    this.userService.load();   // sans effet s'il est déjà chargé
  }
}
