import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { navigation } from './navigation';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly router = inject(Router);
  readonly groups = [
    { name: 'Espace', items: navigation.filter(item => item.group === 'Espace') },
    { name: 'Explorer', items: navigation.filter(item => item.group === 'Explorer') }
  ];
  readonly menuOpen = signal(false);
  readonly currentPath = toSignal(this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    map(event => event.urlAfterRedirects.split(/[?#]/)[0])
  ), { initialValue: '/' });
  readonly currentLabel = () => navigation.find(item => item.path === this.currentPath())?.label ?? 'Accueil';
  readonly currentPage = () => navigation.find(item => item.path === this.currentPath());
}
