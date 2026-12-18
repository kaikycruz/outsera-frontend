import { Movie } from './../../core/models/movie';
import { Component } from '@angular/core';
import { MovieService } from 'src/app/core/services/movie.service';

@Component({
  selector: 'app-winners-by-year',
  templateUrl: './winners-by-year.component.html',
  styleUrls: ['./winners-by-year.component.scss'],
})
export class WinnersByYearComponent {
  movies: Movie[] = [];
  year: number | null = null;
  loading = false;
  error = false;
  searched = false;

  constructor(private movieService: MovieService) {}

  search(): void {
    if (this.year == null) return;
    this.loading = true;
    this.error = false;
    this.movieService.getWinnersByYear(this.year).subscribe({
      next: (response) => {
        this.movies = response;
        this.loading = false;
        this.searched = true;
      },
      error: () => {
        this.error = true;
        this.loading = false;
        this.searched = false;
      },
    });
  }
}
