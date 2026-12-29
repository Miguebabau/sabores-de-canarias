import { Component, computed, effect, inject, input, model, signal } from '@angular/core';
import { recipes } from '../data/recipes';
import { Category, Recipe } from '../models/recipe';
import { FavoritesService } from '../services/favorites';
import { RecipeFilterComponent } from './recipe-filter';
import { RecipeCardComponent } from './recipe-card';
import { RecipeDetailComponent } from './recipe-detail';

function normalize(value: string): string {
  return value
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

@Component({
  selector: 'app-gallery',
  imports: [RecipeCardComponent, RecipeFilterComponent, RecipeDetailComponent],
  templateUrl: './gallery.html',
})
export class GalleryComponent {
  readonly favorites = inject(FavoritesService);
  readonly onlyFavorites = model.required<boolean>();
  readonly reset = input.required<number>();
  readonly query = signal('');
  readonly category = signal<Category | null>(null);
  readonly selected = signal<Recipe | null>(null);
  readonly results = computed(() => {
    const query = normalize(this.query().trim());
    return recipes.filter(
      (recipe) =>
        (!this.onlyFavorites() || this.favorites.has(recipe.id)) &&
        (!this.category() || recipe.category === this.category()) &&
        (normalize(recipe.name).includes(query) ||
          recipe.ingredients.some((i) => normalize(i.name).includes(query))),
    );
  });

  constructor() {
    effect(() => {
      this.reset();
      this.query.set('');
      this.category.set(null);
    });
  }

  clear(): void {
    this.query.set('');
    this.category.set(null);
    this.onlyFavorites.set(false);
  }
}
