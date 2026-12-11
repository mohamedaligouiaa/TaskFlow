import { Component, inject } from '@angular/core';
import { FavoritesService } from '../../../core/services/favorites';
import { RouterLink, RouterLinkActive } from '@angular/router';


@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './app-header.html',
  imports: [RouterLink, RouterLinkActive],
})
export class AppHeader {
  favorites = inject(FavoritesService);
}
