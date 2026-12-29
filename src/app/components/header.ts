import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-header',
  template: ` <header class="wrap">
    <a class="brand" href="#inicio" (click)="navigate.emit(false)">
      <img src="islas.svg" alt="" width="45" height="42" />Sabores de Canarias
    </a>
    <nav aria-label="Principal">
      <a
        href="#recetas"
        [attr.aria-current]="favorites() ? null : 'true'"
        (click)="navigate.emit(false)"
        >Recetas</a
      >
      <a
        href="#recetas"
        [attr.aria-current]="favorites() ? 'true' : null"
        (click)="navigate.emit(true)"
      >
        <span class="heart" aria-hidden="true">♡</span> Favoritos
      </a>
    </nav>
  </header>`,
  host: { id: 'inicio' },
})
export class HeaderComponent {
  readonly favorites = input.required<boolean>();
  readonly navigate = output<boolean>();
}
