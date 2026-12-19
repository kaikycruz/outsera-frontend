import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';

import { MovieService } from './movie.service';

describe('MovieService', () => {
  let service: MovieService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(MovieService);
    http = TestBed.inject(HttpTestingController);
  });

  it('should send page and size without filters', () => {
    service.getMovies(0, 10, undefined, undefined).subscribe();

    const req = http.expectOne(
      (r) => r.url === 'https://challenge.outsera.tech/api/movies',
    );
    expect(req.request.params.get('page')).toBe('0');
    expect(req.request.params.get('size')).toBe('10');
    expect(req.request.params.get('winner')).toBeFalse();
    expect(req.request.params.get('year')).toBeFalse();
    req.flush({ content: [], totalPages: 0, totalElements: 0, number: 0, size: 10})
  });
});
