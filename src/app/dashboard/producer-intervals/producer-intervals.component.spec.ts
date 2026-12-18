import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProducerIntervalsComponent } from './producer-intervals.component';

describe('ProducerIntervalsComponent', () => {
  let component: ProducerIntervalsComponent;
  let fixture: ComponentFixture<ProducerIntervalsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProducerIntervalsComponent]
    });
    fixture = TestBed.createComponent(ProducerIntervalsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
