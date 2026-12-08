import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../../../services/catalog.service';
import { BottlePlaceholder } from '../../../../shared/bottle-placeholder';
import { RevealDirective } from '../../../../shared/reveal.directive';

/** Fichas de categoría antes de "Ver más". */
export const SHOWN = 5;

/**
 * Categorías reales del catálogo (API) con productos visibles: las primeras {@link SHOWN} y una ficha
 * "Ver más" al catálogo. Foto: `iconUrl` de la categoría o, si no tiene, la del primer producto con foto.
 * Sin categorías (o sin API), la sección no se muestra.
 */
@Component({
  selector: 'app-categories',
  imports: [RouterLink, RevealDirective, BottlePlaceholder],
  template: `
    @if (categories().length) {
      <section id="categorias" class="cats ambient candle-edge" aria-labelledby="cats-title">
        <div class="container">
          <h2 id="cats-title" class="title" appReveal>Para cada ocasión</h2>
          <p class="hint" aria-hidden="true">Desliza para ver más</p>
        </div>
        <ul class="rail" appReveal="stagger" aria-label="Categorías">
          @for (c of shown(); track c.id) {
            <li class="tile" [attr.data-cat]="c.slug">
              <a
                routerLink="/catalogo"
                [queryParams]="{ categoria: c.slug }"
                [attr.aria-label]="'Ver ' + c.name + ' en el catálogo'"
              >
                <span class="media">
                  @if (c.image; as src) {
                    <img [src]="src" alt="" loading="lazy" decoding="async" />
                  } @else {
                    <app-bottle-placeholder class="ph" />
                  }
                </span>
                <span class="name">{{ c.name }}</span>
              </a>
            </li>
          }
          @if (hidden() > 0) {
            <li class="tile more">
              <a routerLink="/catalogo" [attr.aria-label]="'Ver las ' + hidden() + ' categorías restantes en el catálogo'">
                <span class="media" aria-hidden="true"><span class="plus">+</span></span>
                <span class="name">Ver más<small>{{ hidden() }} categorías</small></span>
              </a>
            </li>
          }
        </ul>
      </section>
    }
  `,
  styleUrl: './categories.css',
})
export class Categories {
  private readonly catalog = inject(CatalogService);
  protected readonly categories = computed(() => {
    const products = this.catalog.products();
    return this.catalog.categories().flatMap((c) => {
      const own = products.filter((p) => p.categorySlug === c.slug);
      return own.length ? [{ ...c, image: c.iconUrl ?? own.find((p) => p.imageUrl)?.imageUrl }] : [];
    });
  });
  protected readonly shown = computed(() => this.categories().slice(0, SHOWN));
  protected readonly hidden = computed(() => Math.max(this.categories().length - SHOWN, 0));

  constructor() {
    void this.catalog.load();
  }
}
