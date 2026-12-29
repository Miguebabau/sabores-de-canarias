import {
  AfterViewInit,
  Component,
  computed,
  ElementRef,
  OnInit,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { Ingredient, Recipe } from '../models/recipe';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.html',
})
export class RecipeDetailComponent implements OnInit, AfterViewInit {
  readonly recipe = input.required<Recipe>();
  readonly recipes = input.required<readonly Recipe[]>();
  readonly closed = output<void>();
  readonly detail = viewChild.required<ElementRef<HTMLDialogElement>>('detail');
  readonly viewer = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');
  readonly servings = signal(1);
  readonly index = signal(0);
  readonly photo = computed(() => this.recipes()[this.index()]);
  private readonly format = new Intl.NumberFormat('es-ES', { maximumFractionDigits: 2 });

  ngOnInit(): void {
    this.servings.set(this.recipe().servings);
  }

  ngAfterViewInit(): void {
    this.detail().nativeElement.showModal();
  }

  changeServings(delta: number): void {
    this.servings.update((n) => Math.max(1, Math.min(12, n + delta)));
  }

  quantity(ingredient: Ingredient): string {
    if (typeof ingredient.amount === 'string') return ingredient.amount;
    return this.format.format((ingredient.amount * this.servings()) / this.recipe().servings);
  }

  enlarge(): void {
    this.index.set(this.recipes().indexOf(this.recipe()));
    this.viewer().nativeElement.showModal();
  }

  move(delta: number): void {
    const length = this.recipes().length;
    this.index.update((index) => (index + delta + length) % length);
  }

  onKey(event: KeyboardEvent): void {
    if (event.key === 'ArrowLeft') this.move(-1);
    if (event.key === 'ArrowRight') this.move(1);
  }
}
