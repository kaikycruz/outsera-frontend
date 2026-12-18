import { Component, OnInit } from '@angular/core';
import {
  MaxMinWinIntervalForProducer,
  ProducerInterval,
} from 'src/app/core/models/stats';
import { MovieService } from 'src/app/core/services/movie.service';

@Component({
  selector: 'app-producer-intervals',
  templateUrl: './producer-intervals.component.html',
  styleUrls: ['./producer-intervals.component.scss'],
})
export class ProducerIntervalsComponent implements OnInit {
  minInterval: ProducerInterval[] = [];
  maxInterval: ProducerInterval[] = [];
  loading = true;
  error = false;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.movieService.getMaxMinWinInterval().subscribe({
      next: (response) => {
        this.minInterval = response.min;
        this.maxInterval = response.max;
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }
}
