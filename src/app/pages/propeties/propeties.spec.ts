import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Propeties } from './propeties';

describe('Propeties', () => {
  let component: Propeties;
  let fixture: ComponentFixture<Propeties>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Propeties],
    }).compileComponents();

    fixture = TestBed.createComponent(Propeties);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
