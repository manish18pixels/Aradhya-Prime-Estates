import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Sell } from './sell';
import { TranslationService } from '../../i18n/translation.service';

describe('Sell', () => {
  let component: Sell;
  let fixture: ComponentFixture<Sell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sell],
    }).compileComponents();

    fixture = TestBed.createComponent(Sell);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should provide seller details, land fields, and media inputs', () => {
    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('input[name="sellerName"][required]')).not.toBeNull();
    expect(element.querySelector('input[name="phone"][required]')).not.toBeNull();
    expect(element.querySelector('select[name="landType"][required]')).not.toBeNull();
    expect(element.querySelector('input[name="landArea"][required]')).not.toBeNull();
    expect(element.querySelector('select[name="ownershipStatus"]')).not.toBeNull();
    expect(element.querySelector('input[name="photos"][type="file"]')).not.toBeNull();
    expect(element.querySelector('input[name="videos"][type="file"][multiple]')).not.toBeNull();
  });

  it('should display the selected language', () => {
    const translations = TestBed.inject(TranslationService);
    const heading: HTMLElement | null = fixture.nativeElement.querySelector('#sell-title');

    translations.setLanguage('en');
    fixture.detectChanges();
    expect(heading?.textContent).toContain('The right buyer starts with the right land.');

    translations.setLanguage('hi');
    fixture.detectChanges();
    expect(heading?.textContent).toContain('सही खरीदार की शुरुआत सही ज़मीन से होती है।');
  });
});
