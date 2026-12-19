import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProducerIntervalsComponent } from './producer-intervals.component';
import { MovieService } from 'src/app/core/services/movie.service';
import { of, throwError } from 'rxjs';

describe('ProducerIntervalsComponent', () => {
  let component: ProducerIntervalsComponent;
  let fixture: ComponentFixture<ProducerIntervalsComponent>;
  let service: jasmine.SpyObj<MovieService>;

  beforeEach(() => {
    service = jasmine.createSpyObj('MovieService', ['getMaxMinWinInterval']);

    TestBed.configureTestingModule({
      declarations: [ProducerIntervalsComponent],
      providers: [{ provide: MovieService, useValue: service }],
    });
    fixture = TestBed.createComponent(ProducerIntervalsComponent);
    component = fixture.componentInstance;
  });

  it('should return producers with longest and shortest interval between wins', () => {
    service.getMaxMinWinInterval.and.returnValue(
      of({
        min: [
          {
            producer: 'A',
            interval: 2,
            previousWin: 2000,
            followingWin: 2002,
          },
        ],
        max: [
          {
            producer: 'B',
            interval: 5,
            previousWin: 2000,
            followingWin: 2005,
          },
        ],
      }),
    );

    fixture.detectChanges();

    expect(component.minInterval).toEqual([
      { producer: 'A', interval: 2, previousWin: 2000, followingWin: 2002 },
    ]);
    expect(component.maxInterval).toEqual([
      {
        producer: 'B',
        interval: 5,
        previousWin: 2000,
        followingWin: 2005,
      },
    ]);
    expect(component.loading).toBeFalse();
  });

  it('should return error', () => {
    service.getMaxMinWinInterval.and.returnValue(
      throwError(() => new Error('Fail')),
    );

    fixture.detectChanges();

    expect(component.error).toBeTrue();
    expect(component.loading).toBeFalse();
  });
});
