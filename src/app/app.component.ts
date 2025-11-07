import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
  <div class="header">
    <div class="brand">Smart TV Video Catalog</div>
    <div>Use ← → ↑ ↓ and Enter for navigation</div>
  </div>
  <div class="container"><router-outlet></router-outlet></div>`
})
export class AppComponent {}
