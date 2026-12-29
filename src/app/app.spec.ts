import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';
import { recipes } from './data/recipes';
import { FavoritesService } from './services/favorites';
import { RecipeDetailComponent } from './components/recipe-detail';

describe('Sabores de Canarias', () => {
  const key = 'sabores-de-canarias.favorites';
  beforeEach(() => localStorage.removeItem(key));
  afterEach(() => localStorage.removeItem(key));

  function render() {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const search = (value: string) => {
      const field = root.querySelector<HTMLInputElement>('input')!;
      field.value = value;
      field.dispatchEvent(new Event('input'));
      fixture.detectChanges();
    };
    const click = (selector: string) => {
      root.querySelector<HTMLButtonElement>(selector)!.click();
      fixture.detectChanges();
    };
    const names = () => Array.from(root.querySelectorAll('article h3'), (node) => node.textContent);
    return { root, search, click, names };
  }

  it('presenta las doce recetas con identificadores únicos y datos de elaboración', () => {
    expect(new Set(recipes.map((r) => r.id)).size).toBe(12);
    expect(recipes.every((r) => r.steps.length && r.ingredients.length && r.alt && r.image)).toBe(
      true,
    );
    expect(render().names()).toEqual(recipes.map((r) => r.name));
  });

  it('busca por nombre y por ingrediente sin distinguir mayúsculas ni tildes', () => {
    const { search, names } = render();
    search('  ESCALDON ');
    expect(names()).toEqual(['Escaldón de gofio']);
    search('AZUCAR');
    expect(names()).toEqual(['Bienmesabe', 'Frangollo', 'Quesillo canario']);
  });

  it('combina categoría y búsqueda, anuncia el vacío y restablece los filtros', () => {
    const { search, click, names, root } = render();
    click('.categories button:nth-child(5)');
    expect(names()).toEqual(['Mojo rojo', 'Mojo verde']);
    search('cilantro');
    expect(names()).toEqual(['Mojo verde']);
    search('almendra');
    expect(root.querySelector('.empty')).toBeTruthy();
    expect(root.querySelector('[role=status]')?.textContent).toContain('0 recetas');
    click('.reset');
    expect(names()).toHaveLength(12);
  });

  it('guarda y elimina favoritas y recupera las guardadas al iniciar el servicio', () => {
    const { click, names } = render();
    click('.like');
    expect(new FavoritesService().has('papas')).toBe(true);
    click('nav a:last-child');
    expect(names()).toEqual(['Papas arrugadas']);
    click('.like');
    expect(names()).toHaveLength(0);
    expect(new FavoritesService().has('papas')).toBe(false);
  });

  it('tolera datos dañados en el almacenamiento', () => {
    localStorage.setItem(key, 'malformado');
    expect(new FavoritesService().has('papas')).toBe(false);
  });

  it('escala desde las cantidades originales y mantiene la sal al gusto', () => {
    const fixture = TestBed.createComponent(RecipeDetailComponent);
    const detail = fixture.componentInstance;
    const recipe = recipes.find((r) => r.id === 'ropa')!;
    fixture.componentRef.setInput('recipe', recipe);
    detail.ngOnInit();
    detail.changeServings(30);
    expect(detail.servings()).toBe(12);
    expect(detail.quantity(recipe.ingredients[0])).toBe('1200');
    detail.changeServings(-20);
    expect(detail.servings()).toBe(1);
    expect(detail.quantity(recipe.ingredients[0])).toBe('100');
    detail.changeServings(3);
    expect(detail.quantity(recipe.ingredients[0])).toBe('400');
    expect(detail.quantity(recipe.ingredients.at(-1)!)).toBe('al gusto');
  });
});
