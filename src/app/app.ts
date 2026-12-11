import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RouterOutlet,
} from '@angular/router';
import { AppHeader } from './shared/components/app-header/app-header';
import { Toast } from './shared/components/toast/toast';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AppHeader, Toast],
  templateUrl: './app.html',
})
export class App {
  private router = inject(Router);

  /** true entre NavigationStart et la fin de la navigation */
  navigating = signal(false);

  constructor() {
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (event instanceof NavigationStart) {
        this.navigating.set(true);
      } else if (event instanceof NavigationEnd) {
        this.navigating.set(false);
        console.log('Navigation réussie →', event.urlAfterRedirects);   // 4.6
      } else if (event instanceof NavigationCancel || event instanceof NavigationError) {
        this.navigating.set(false);                                       // 4.5
      }
    });
  }
}
