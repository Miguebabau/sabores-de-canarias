import { Injectable, signal } from '@angular/core';
import { recipes } from '../data/recipes';

const key = 'sabores-de-canarias.favorites';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly ids = signal(this.load());
  readonly saveError = signal(false);

  has(id: string): boolean {
    return this.ids().includes(id);
  }

  toggle(id: string): void {
    this.ids.update((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
    try {
      localStorage.setItem(key, JSON.stringify(this.ids()));
      this.saveError.set(false);
    } catch {
      this.saveError.set(true);
    }
  }

  private load(): string[] {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
      return Array.isArray(stored)
        ? recipes.filter((r) => stored.includes(r.id)).map((r) => r.id)
        : [];
    } catch {
      return [];
    }
  }
}
