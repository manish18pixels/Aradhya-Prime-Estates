import { Component,signal } from '@angular/core';

import { UpperCasePipe } from '@angular/common';

@Component({
  imports: [UpperCasePipe],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {

  name = signal('Aradhya Prime Estates');
}
