import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieListComponent } from './movie-list.component';
import { MovieService } from 'src/app/core/services/movie.service';
import { of, throwError } from 'rxjs';
import { FormsModule } from '@angular/forms';

describe('MovieListComponent', () => {
  let component: MovieListComponent;
  let fixture: ComponentFixture<MovieListComponent>;
  let service: jasmine.SpyObj<MovieService>;

  const pageResponse = {
    content: [
      {
        id: 1,
        year: 2003,
        title: 'A',
        studios: [],
        producers: [],
        winner: true,
      },
    ],
    totalPages: 3,
    totalElements: 30,
    number: 0,
    size: 10,
  };

  beforeEach(() => {
    service = jasmine.createSpyObj('MovieService', ['getMovies']);
    service.getMovies.and.returnValue(of(pageResponse));

    TestBed.configureTestingModule({
      declarations: [MovieListComponent],
      imports: [FormsModule],
      providers: [{ provide: MovieService, useValue: service }],
    });
    fixture = TestBed.createComponent(MovieListComponent);
    component = fixture.componentInstance;
  });

  it('should load all movies and totals on init', () => {
    fixture.detectChanges();

    expect(service.getMovies).toHaveBeenCalledWith(0, 10, undefined, undefined);
    expect(component.movies.length).toBe(1);
    expect(component.totalPages).toBe(3);
    expect(component.totalElements).toBe(30);
    expect(component.loading).toBeFalse();
  });

  it('should return error', () => {
    service.getMovies.and.returnValue(throwError(() => new Error('Fail')));

    fixture.detectChanges();

    expect(component.error).toBeTrue();
    expect(component.loading).toBeFalse();
  });

  it('should go back to page 0', () => {
    component.page = 2;
    component.year = 2000;

    component.applyFilters();

    expect(component.page).toBe(0);
    expect(service.getMovies).toHaveBeenCalledWith(0, 10, undefined, 2000);
  });

  it('should load the requested page when its valid', () => {
    fixture.detectChanges();

    component.goToPage(1);

    expect(component.page).toBe(1);
    expect(service.getMovies).toHaveBeenCalledWith(1, 10, undefined, undefined);
  });

  it('should ignore pages out of the range', () => {
    fixture.detectChanges();
    service.getMovies.calls.reset();

    component.goToPage(-1);
    component.goToPage(3);


    expect(component.page).toBe(0);
    expect(service.getMovies).not.toHaveBeenCalled();
  });

});
