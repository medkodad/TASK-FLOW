import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PaysService } from './pays.service';

describe('PaysService', () => {
  let service: PaysService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(PaysService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads country details and population', () => {
    const country = { id: 'MAR', name: 'Morocco', capitalCity: 'Rabat', region: { value: 'Middle East & North Africa' } };
    let result: unknown;
    service.getPays('MAR').subscribe(value => result = value);
    http.expectOne('https://api.worldbank.org/v2/country/MAR?format=json').flush([{}, [country]]);
    http.expectOne('https://api.worldbank.org/v2/country/MAR/indicator/SP.POP.TOTL?format=json&mrnev=1')
      .flush([{}, [{ value: 37000000 }]]);
    expect(result).toEqual({ pays: country, population: 37000000 });
  });

  it('keeps country details if population is unavailable', () => {
    const country = { id: 'FRA', name: 'France', capitalCity: 'Paris', region: { value: 'Europe & Central Asia' } };
    let result: unknown;
    service.getPays('FRA').subscribe(value => result = value);
    http.expectOne('https://api.worldbank.org/v2/country/FRA?format=json').flush([{}, [country]]);
    http.expectOne('https://api.worldbank.org/v2/country/FRA/indicator/SP.POP.TOTL?format=json&mrnev=1')
      .flush(null, { status: 503, statusText: 'Unavailable' });
    expect(result).toEqual({ pays: country, population: null });
  });
});
