import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';

import { MovieService } from './movie.service';
import { Movie } from '../models/movie';

describe('MovieService', () => {
  let service: MovieService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(MovieService);
    http = TestBed.inject(HttpTestingController);
  });

  it('should not send empty filters', () => {
    service.getMovies(0, 10, undefined, undefined).subscribe();

    const req = http.expectOne(
      (r) => r.url === 'https://challenge.outsera.tech/api/movies',
    );
    expect(req.request.params.get('page')).toBe('0');
    expect(req.request.params.get('size')).toBe('10');
    expect(req.request.params.get('winner')).toBe(null);
    expect(req.request.params.get('year')).toBe(null);
    req.flush({
      content: [],
      totalPages: 0,
      totalElements: 0,
      number: 0,
      size: 10,
    });
  });

  it('should send with year and winner param', () => {
    service.getMovies(0, 10, true, 2003).subscribe();

    const req = http.expectOne(
      (r) => r.url === 'https://challenge.outsera.tech/api/movies',
    );

    expect(req.request.params.get('winner')).toBe('true');
    expect(req.request.params.get('year')).toBe('2003');
    req.flush({
      content: [],
      totalPages: 0,
      totalElements: 0,
      number: 0,
      size: 10,
    });
  });

  it('should return winners by year', () => {
    let result: Movie[] = [];
    service.getWinnersByYear(2003).subscribe((r) => (result = r));

    const req = http.expectOne(
      (r) =>
        r.url === 'https://challenge.outsera.tech/api/movies/winnersByYear',
    );

    expect(req.request.params.get('year')).toBe('2003');

    req.flush([
      {
        id: 1,
        year: 2003,
        title: 'A',
        studios: [],
        producers: [],
        winner: true,
      },
    ]);
    expect(result.length).toBe(1);
  });

  afterEach(() => http.verify());
});
