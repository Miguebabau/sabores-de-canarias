import { Component, model } from '@angular/core';
import { categories, Category } from '../models/recipe';

@Component({
  selector: 'app-recipe-filter',
  template: ` <div class="filters">
    <label class="search">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <input
        type="search"
        aria-label="Buscar por receta o ingrediente"
        placeholder="Buscar receta o ingrediente…"
        [value]="query()"
        (input)="query.set(field.value)"
        #field
      />
    </label>
    <div role="group" aria-label="Categorías" class="categories">
      <button [attr.aria-pressed]="category() === null" (click)="category.set(null)">Todas</button>
      @for (item of categories; track item) {
        <button [attr.aria-pressed]="category() === item" (click)="category.set(item)">
          {{ item }}
        </button>
      }
    </div>
  </div>`,
})
export class RecipeFilterComponent {
  readonly query = model.required<string>();
  readonly category = model.required<Category | null>();
  readonly categories = categories;
}
