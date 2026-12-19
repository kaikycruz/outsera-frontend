import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SidebarComponent } from './sidebar.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('SidebarComponent', () => {
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SidebarComponent],
      imports: [RouterTestingModule],
    });
    fixture = TestBed.createComponent(SidebarComponent);
    fixture.detectChanges();
  });

  it('should have links to dashboard and movies list', () => {
    const links = fixture.nativeElement.querySelectorAll('a');

    expect(links.length).toBe(2);
    expect(links[0].getAttribute('href')).toBe('/dashboard');
    expect(links[1].getAttribute('href')).toBe('/movies');
  });
});
