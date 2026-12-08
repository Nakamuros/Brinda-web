import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';
import { Category } from '../../../../models/category';
import { Product } from '../../../../models/product';
import { CatalogService } from '../../../../services/catalog.service';
import { Categories } from './categories';

// GSAP necesita un navegador real: en jsdom se sustituye (la animación no se prueba aquí).
vi.mock('gsap', () => ({
  gsap: {
    registerPlugin: () => undefined,
    context: (fn: () => void) => {
      fn();
      return { revert: () => undefined };
    },
    from: () => undefined,
    set: () => undefined,
    to: () => undefined,
  },
}));
vi.mock('gsap/ScrollTrigger', () => ({ ScrollTrigger: {} }));

const cat = (n: number): Category => ({ id: n, name: `Cat ${n}`, slug: `cat-${n}`, active: true, displayOrder: n });
const prod = (slug: string, imageUrl?: string): Product => ({
  id: `${slug}-${imageUrl ?? 'sin'}`,
  slug: `${slug}-p`,
  name: slug,
  description: '',
  price: 1,
  finalPrice: 1,
  onOffer: false,
  imageUrl,
  categorySlug: slug,
  categoryName: slug,
  featured: false,
  inStock: true,
  productType: 'PRODUCT',
});

async function render(categories: Category[], products: Product[]) {
  TestBed.configureTestingModule({
    imports: [Categories],
    providers: [
      provideRouter([]),
      { provide: CatalogService, useValue: { categories: signal(categories), products: signal(products), load: async () => {} } },
    ],
  });
  const fixture = TestBed.createComponent(Categories);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Categories (landing)', () => {
  it('muestra 5 categorías con productos, su foto y una ficha "Ver más" con las restantes', async () => {
    const cats = [1, 2, 3, 4, 5, 6, 7, 8].map(cat);
    // cat-2 sin productos (no cuenta); cat-1: el primer producto sin foto, el segundo con foto
    const products = [prod('cat-1'), prod('cat-1', '/img/1.webp'), ...[3, 4, 5, 6, 7, 8].map((n) => prod(`cat-${n}`, `/img/${n}.webp`))];
    const el = await render(cats, products);
    const tiles = [...el.querySelectorAll('.tile:not(.more)')];
    expect(tiles.map((t) => t.getAttribute('data-cat'))).toEqual(['cat-1', 'cat-3', 'cat-4', 'cat-5', 'cat-6']);
    expect(tiles[0].querySelector('img')?.getAttribute('src')).toBe('/img/1.webp');
    const more = el.querySelector('.tile.more a')!;
    expect(more.getAttribute('href')).toBe('/catalogo');
    expect(more.textContent).toContain('Ver más');
    expect(more.textContent).toContain('2 categorías');
  });

  it('sin categorías de sobra no muestra "Ver más"; sin foto usa la ilustración', async () => {
    const el = await render([cat(1)], [prod('cat-1')]);
    expect(el.querySelectorAll('.tile').length).toBe(1);
    expect(el.querySelector('.tile.more')).toBeNull();
    expect(el.querySelector('app-bottle-placeholder')).not.toBeNull();
  });
});
