import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Movie } from '../models/movie';
import { Page } from '../models/page';
import {
  MaxMinWinIntervalForProducer,
  StudioWithWinCountResponse,
  YearsWithMultipleWinners,
} from '../models/stats';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private readonly baseUrl = 'https://challenge.outsera.tech/api/movies';

  constructor(private http: HttpClient) {}

  getMovies(
    page: number,
    size: number,
    winner?: boolean | undefined,
    year?: number | undefined,
  ): Observable<Page<Movie>> {
    let params = new HttpParams().set('page', page).set('size', size);

    if (winner !== undefined) {
      params = params.set('winner', winner);
    }

    if (year !== undefined) {
      params = params.set('year', year);
    }

    return this.http.get<Page<Movie>>(this.baseUrl, { params });
  }

  getYearsWithMultipleWinners(): Observable<YearsWithMultipleWinners> {
    return this.http.get<YearsWithMultipleWinners>(
      `${this.baseUrl}/yearsWithMultipleWinners`,
    );
  }

  getStudiosWithWinCount(): Observable<StudioWithWinCountResponse> {
    return this.http.get<StudioWithWinCountResponse>(
      `${this.baseUrl}/studiosWithWinCount`,
    );
  }

  getWinnersByYear(year: number): Observable<Movie[]> {
    const params = new HttpParams().set('year', year);
    return this.http.get<Movie[]>(`${this.baseUrl}/winnersByYear`, { params });
  }

  getMaxMinWinInterval(): Observable<MaxMinWinIntervalForProducer> {
    return this.http.get<MaxMinWinIntervalForProducer>(
      `${this.baseUrl}/maxMinWinIntervalForProducers`,
    );
  }
}
