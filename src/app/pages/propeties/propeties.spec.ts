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

  it('should link property visitors to the land-selling form', () => {
    const link: HTMLAnchorElement | null = fixture.nativeElement.querySelector('.property-cta a');

    expect(link?.getAttribute('href')).toBe('/sell-property');
  });
});
