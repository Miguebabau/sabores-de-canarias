import { Component, inject, input, output } from '@angular/core';
import { Recipe } from '../models/recipe';
import { FavoritesService } from '../services/favorites';

@Component({
  selector: 'app-recipe-card',
  template: ` <article>
    <div class="photo">
      <img
        [src]="recipe().image.replace('images/', 'images/tarjetas/')"
        [alt]="recipe().alt"
        loading="lazy"
        width="640"
        height="448"
      />
    </div>
    <div class="card-body">
      <span class="category">{{ recipe().category }}</span>
      <h3>
        <button class="open" (click)="open.emit()">{{ recipe().name }}</button>
      </h3>
      <div class="meta">
        <span
          ><svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v6l4 2" /></svg
          >{{ recipe().minutes }} min</span
        >
        <span
          ><svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="3"
            aria-hidden="true"
          >
            <path d="M5 20v-6m7 6V9m7 11V4" /></svg
          >{{ recipe().difficulty }}</span
        >
      </div>
    </div>
    <button
      class="like"
      [attr.aria-label]="'Favorita: ' + recipe().name"
      [attr.aria-pressed]="favorites.has(recipe().id)"
      (click)="favorites.toggle(recipe().id)"
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        stroke="currentColor"
        stroke-width="1.8"
        aria-hidden="true"
      >
        <path d="M12 21 3.8 13C-3 5.5 7 0 12 6.4 17 0 27 5.5 20.2 13Z" />
      </svg>
    </button>
  </article>`,
})
export class RecipeCardComponent {
  readonly recipe = input.required<Recipe>();
  readonly open = output<void>();
  readonly favorites = inject(FavoritesService);
}
