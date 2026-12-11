import { Injectable, signal } from '@angular/core';

export interface AppNotification {
  type: 'success' | 'error';
  text: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private timer?: ReturnType<typeof setTimeout>;
  readonly current = signal<AppNotification | null>(null);

  success(text: string): void { this.show({ type: 'success', text }); }
  error(text: string): void { this.show({ type: 'error', text }); }

  dismiss(): void {
    clearTimeout(this.timer);
    this.current.set(null);
  }

  private show(n: AppNotification): void {
    clearTimeout(this.timer);
    this.current.set(n);
    this.timer = setTimeout(() => this.current.set(null), 4000);
  }
}
