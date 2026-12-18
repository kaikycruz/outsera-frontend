import { Component, OnInit } from '@angular/core';
import { StudioWithWinCount } from 'src/app/core/models/stats';
import { MovieService } from 'src/app/core/services/movie.service';

@Component({
  selector: 'app-top-studios',
  templateUrl: './top-studios.component.html',
  styleUrls: ['./top-studios.component.scss'],
})
export class TopStudiosComponent implements OnInit {
  studios: StudioWithWinCount[] = [];
  loading = true;
  error = false;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getStudiosWithWinCount().subscribe({
      next: (response) => {
        this.studios = [...response.studios]
          .sort((a, b) => b.winCount - a.winCount)
          .slice(0, 3);
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }
}
