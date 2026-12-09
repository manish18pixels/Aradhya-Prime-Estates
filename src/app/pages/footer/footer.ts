import { Component,signal } from '@angular/core';
import { UpperCasePipe,TitleCasePipe } from '@angular/common';
import { TranslatePipe } from '../../i18n/translate.pipe';

@Component({
  imports: [UpperCasePipe,TitleCasePipe, TranslatePipe],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {

  name = signal('Aradhya Prime Estates');
  mail = signal('hello@aradhyaprimeestates.com');
  contactUs = signal('test, 1234567890, Masaurhi, Patna, Bihar, India');
}
