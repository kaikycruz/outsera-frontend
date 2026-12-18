import { Component } from '@angular/core';
import { MovieService } from './core/services/movie.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'outsera-frontend';

  constructor(public service: MovieService) {}

  getYearsWithMultipleWinners() {
    this.service.getYearsWithMultipleWinners().subscribe(r => console.log(r));
  }

  getStudiosWithWinCount() {
    this.service.getStudiosWithWinCount().subscribe(r => console.log(r));
  }

  getMovies() {
    this.service.getMovies(0, 10, false, 2018).subscribe(r => console.log(r));
  }

  getWinnerByYear() {
    this.service.getWinnersByYear(2010).subscribe(r => console.log(r));
  }

  getMaxMinWinInterval() {
    this.service.getMaxMinWinInterval().subscribe(r => console.log(r));
  }
}
