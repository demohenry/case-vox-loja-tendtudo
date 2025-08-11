import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, finalize, map, tap } from 'rxjs';
import { ApiClient } from '../../../services/api-client.service';
import { Product, ProductsResponse } from '../../../models/product.model';

const KEY = 'fs_products_v1';

@Injectable({ providedIn: 'root' })
export class ProductStore {
  private api = inject(ApiClient);

  private _products$ = new BehaviorSubject<Product[]>(this.restore());
  private _loading$  = new BehaviorSubject<boolean>(false);

  products$ = this._products$.asObservable();
  loading$  = this._loading$.asObservable();

  private restore(): Product[] {
    try {
      const raw = sessionStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private persist(list: Product[]) {
    sessionStorage.setItem(KEY, JSON.stringify(list));
  }

  load() {
    if (this._products$.value.length) return;
    this._loading$.next(true);
    this.api.get<ProductsResponse>('/products')
      .pipe(
        tap(r => {
          this._products$.next(r.products);
          this.persist(r.products);
        }),
        finalize(() => this._loading$.next(false)),
      )
      .subscribe();
  }

  categories$ = this.products$.pipe(
  map(list => {
    const set = new Set<string>();
    for (const p of list) set.add(p.category ?? 'Sem categoria');
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  })
  );

  groups$ = this.products$.pipe(
    map(list => {
      const mapByCategory = new Map<string, Product[]>();
      for (const p of list) {
        const key = p.category ?? 'Sem categoria';
        if (!mapByCategory.has(key)) mapByCategory.set(key, []);
        mapByCategory.get(key)!.push(p);
      }

      for (const [, arr] of mapByCategory) {
        arr.sort((a, b) => a.title.localeCompare(b.title));
      }
      return Array.from(mapByCategory.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([category, products]) => ({ category, products }));
    })
  );

  productMap$ = this.products$.pipe(
    map(list => new Map(list.map(p => [p.id, p])))
  )
}
