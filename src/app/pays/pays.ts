import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { PaysService } from './pays.service';

@Component({
  selector: 'app-pays',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './pays.html',
  styleUrl: './pays.css'
})
export class PaysComponent {
  private readonly drapeaux: Record<string, string> = {
    MAR: '🇲🇦', FRA: '🇫🇷', JPN: '🇯🇵', CAN: '🇨🇦', EGY: '🇪🇬'
  };

  drapeau(code: string) {
    return this.drapeaux[code] ?? '🌍';
  }

  private readonly service = inject(PaysService);
  private readonly reload = new BehaviorSubject('MAR');

  readonly state = toSignal(this.reload.pipe(
    switchMap(code => this.service.getPays(code).pipe(
      map(data => ({ status: 'ready' as const, data })),
      catchError(() => of({ status: 'error' as const })),
      startWith({ status: 'loading' as const })
    ))
  ), { initialValue: { status: 'loading' as const } });

  reessayer() {
    this.reload.next(this.reload.value);
  }

  choisirPays(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.reload.next(select.value);
  }
}
