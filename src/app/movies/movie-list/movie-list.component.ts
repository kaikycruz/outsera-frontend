import { Component, OnInit } from '@angular/core';
import { Movie } from 'src/app/core/models/movie';
import { MovieService } from 'src/app/core/services/movie.service';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss'],
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];

  page = 0;
  size = 10;
  totalPages = 0;
  totalElements = 0;

  year: number | undefined = undefined;
  winner: boolean | undefined = undefined;

  loading = true;
  error = false;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    this.loading = true;
    this.error = false;

    this.movieService
      .getMovies(this.page, this.size, this.winner, this.year)
      .subscribe({
        next: (response) => {
          this.movies = response.content;
          this.totalPages = response.totalPages;
          this.totalElements = response.totalElements;
          this.loading = false;
        },
        error: () => {
          this.error = true
          this.loading = false
        }
      });
  }

  applyFilters(): void {
    this.page = 0;
    this.loadMovies();
  }

  goToPage(num: number): void {
    if (num >= 0 && num < this.totalPages) {
      this.page = num;
      this.loadMovies();
    }
  }
 }
