import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WinnersByYearComponent } from './winners-by-year.component';
import { MovieService } from 'src/app/core/services/movie.service';
import { FormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';

describe('WinnersByYearComponent', () => {
  let component: WinnersByYearComponent;
  let fixture: ComponentFixture<WinnersByYearComponent>;
  let service: jasmine.SpyObj<MovieService>;

  beforeEach(() => {
    service = jasmine.createSpyObj('MovieService', ['getWinnersByYear']);

    TestBed.configureTestingModule({
      declarations: [WinnersByYearComponent],
      imports: [FormsModule],
      providers: [{ provide: MovieService, useValue: service }],
    });
    fixture = TestBed.createComponent(WinnersByYearComponent);
    component = fixture.componentInstance;
  });

  it('should search winners', () => {
    const movies = [
      {
        id: 1,
        year: 2003,
        title: 'A',
        studios: [],
        producers: [],
        winner: true,
      },
    ];

    service.getWinnersByYear.and.returnValue(of(movies));
    component.year = 2003;

    component.search();

    expect(service.getWinnersByYear).toHaveBeenCalledWith(2003);
    expect(component.movies).toEqual(movies);
    expect(component.searched).toBeTrue();
    expect(component.loading).toBeFalse();
  });

  it('should not search without year', () => {
    component.year = null;

    component.search();

    expect(service.getWinnersByYear).not.toHaveBeenCalled();
    expect(component.searched).toBeFalse();
  });

  it('should return an empty list', () => {
    service.getWinnersByYear.and.returnValue(of([]));
    component.year = 2003;

    component.search();

    expect(service.getWinnersByYear).toHaveBeenCalledWith(2003);
    expect(component.movies).toEqual([]);
    expect(component.searched).toBeTrue();
    expect(component.loading).toBeFalse();
  });

  it('should return error', () => {
    service.getWinnersByYear.and.returnValue(
      throwError(() => new Error('Fail')),
    );

    component.year = 2001;

    component.search();

    expect(component.error).toBeTrue();
    expect(component.searched).toBeFalse();
    expect(component.loading).toBeFalse();
  });
});
