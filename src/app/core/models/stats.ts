export interface YearWinCount {
  year: number;
  winnerCount: number;
}

export interface StudioWithWinCount {
  name: string;
  winCount: number;
}

export interface MaxMinWinIntervalForProducer {
  min: ProducerInterval[];
  max: ProducerInterval[];
}

export interface ProducerInterval {
  producer: string;
  interval: number;
  previousWin: number;
  followingWin: number;
}

export interface YearsWithMultipleWinners {
  years: YearWinCount[];
}

export interface StudioWithWinCountResponse {
  studios: StudioWithWinCount[];
}
