import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardComponent } from './dashboard.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('DashboardComponent', () => {
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      schemas: [NO_ERRORS_SCHEMA],
    });
    fixture = TestBed.createComponent(DashboardComponent);
    fixture.detectChanges();
  });

  it('should render all panels', () => {
    const el: HTMLElement = fixture.nativeElement;

    expect(el.querySelector('app-years-with-multiple-winners')).not.toBeNull();
    expect(el.querySelector('app-top-studios')).not.toBeNull();
    expect(el.querySelector('app-winners-by-year')).not.toBeNull();
    expect(el.querySelector('app-producer-intervals')).not.toBeNull();
  });
});
