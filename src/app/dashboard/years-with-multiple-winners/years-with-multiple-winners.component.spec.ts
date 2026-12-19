import { ComponentFixture, TestBed } from '@angular/core/testing';

import { YearsWithMultipleWinnersComponent } from './years-with-multiple-winners.component';
import { of, throwError } from 'rxjs';
import { MovieService } from 'src/app/core/services/movie.service';

describe('YearsWithMultipleWinnersComponent', () => {
  let component: YearsWithMultipleWinnersComponent;
  let fixture: ComponentFixture<YearsWithMultipleWinnersComponent>;
  let service: jasmine.SpyObj<MovieService>;

  beforeEach(() => {
    service = jasmine.createSpyObj('MovieService', [
      'getYearsWithMultipleWinners',
    ]);

    TestBed.configureTestingModule({
      declarations: [YearsWithMultipleWinnersComponent],
      providers: [{ provide: MovieService, useValue: service }],
    });
    fixture = TestBed.createComponent(YearsWithMultipleWinnersComponent);
    component = fixture.componentInstance;
  });

  it('should return year with multiple winners', () => {
    service.getYearsWithMultipleWinners.and.returnValue(
      of({
        years: [{ year: 1986, winnerCount: 2 }],
      }),
    );

    fixture.detectChanges();

    expect(component.years).toEqual([{ year: 1986, winnerCount: 2 }]);
    expect(component.loading).toBeFalse();
  });

  it('should return error', () => {
    service.getYearsWithMultipleWinners.and.returnValue(
      throwError(() => new Error('Fail')),
    );

    fixture.detectChanges();

    expect(component.error).toBeTrue();
    expect(component.loading).toBeFalse();
  });
});
