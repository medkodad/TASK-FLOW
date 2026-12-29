import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, forkJoin, map, of } from 'rxjs';
import { Pays, PopulationRecord, WorldBankResponse } from './pays.model';

@Injectable({ providedIn: 'root' })
export class PaysService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.worldbank.org/v2';

  getPays(code: string) {
    const countryCode = encodeURIComponent(code);
    const details = this.http.get<WorldBankResponse<Pays>>(
      `${this.baseUrl}/country/${countryCode}?format=json`
    );
    const population = this.http.get<WorldBankResponse<PopulationRecord>>(
      `${this.baseUrl}/country/${countryCode}/indicator/SP.POP.TOTL?format=json&mrnev=1`
    ).pipe(
      map(response => response[1]?.[0]?.value ?? null),
      catchError(() => of(null))
    );

    return forkJoin({ details, population }).pipe(
      map(({ details, population }) => {
        const pays = details[1]?.[0];
        if (!pays) throw new Error('Pays introuvable');
        return { pays, population };
      })
    );
  }
}
