import { YearWinCount } from './../../core/models/stats';
import { Component, OnInit } from '@angular/core';
import { MovieService } from 'src/app/core/services/movie.service';

@Component({
  selector: 'app-years-with-multiple-winners',
  templateUrl: './years-with-multiple-winners.component.html',
  styleUrls: ['./years-with-multiple-winners.component.scss']
})
export class YearsWithMultipleWinnersComponent implements OnInit {
  years: YearWinCount[] = [];
  loading = true;
  error = false;

  constructor (private movieService: MovieService) {}

  ngOnInit(): void {
      this.movieService.getYearsWithMultipleWinners().subscribe({
        next: (response) => {
          this.years = response.years;
          this.loading = false;
        },
        error: () => {
          this.error = true
          this.loading = false
        }
      })
  }

}
