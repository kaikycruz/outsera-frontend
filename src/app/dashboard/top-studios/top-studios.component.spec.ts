import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopStudiosComponent } from './top-studios.component';
import { MovieService } from 'src/app/core/services/movie.service';
import { of, throwError } from 'rxjs';

describe('TopStudiosComponent', () => {
  let component: TopStudiosComponent;
  let fixture: ComponentFixture<TopStudiosComponent>;
  let service: jasmine.SpyObj<MovieService>;

  beforeEach(() => {
    service = jasmine.createSpyObj('MovieService', ['getStudiosWithWinCount']);

    TestBed.configureTestingModule({
      declarations: [TopStudiosComponent],
      providers: [{ provide: MovieService, useValue: service }],
    });
    fixture = TestBed.createComponent(TopStudiosComponent);
    component = fixture.componentInstance;
  });

  it('should show only the top 3 studios', () => {
    service.getStudiosWithWinCount.and.returnValue(
      of({
        studios: [
          { name: 'A', winCount: 1 },
          { name: 'B', winCount: 9 },
          { name: 'C', winCount: 5 },
          { name: 'D', winCount: 7 },
        ],
      }),
    );

    fixture.detectChanges();

    expect(component.studios.map((s) => s.name)).toEqual(['B', 'D', 'C']);
    expect(component.loading).toBeFalse();
  });

  it('should return error', () => {
    service.getStudiosWithWinCount.and.returnValue(
      throwError(() => new Error('Fail')),
    );

    fixture.detectChanges();

    expect(component.error).toBeTrue();
    expect(component.loading).toBeFalse();
  });
});
