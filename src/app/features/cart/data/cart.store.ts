import { Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { Product } from '../../../models/product.model';

export interface CartLine {
  productId: number;
  title: string;
  price: number;
  thumbnail?: string;
  quantity: number;
}

const KEY = 'fs_cart_v1';

@Injectable({ providedIn: 'root' })
export class CartStore {
  private _lines$ = new BehaviorSubject<CartLine[]>(this.restore());
  lines$ = this._lines$.asObservable();

  totalItems$ = this.lines$.pipe(
    map(lines => lines.reduce((sum, l) => sum + l.quantity, 0))
  );

  totalAmount$ = this.lines$.pipe(
    map(lines => lines.reduce((sum, l) => sum + l.price * l.quantity, 0))
  );

  private persist(lines: CartLine[]) {
    sessionStorage.setItem(KEY, JSON.stringify(lines));
  }

  private restore(): CartLine[] {
    try {
      const raw = sessionStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  add(product: Product, qty = 1) {
    const curr = [...this._lines$.value];
    const idx = curr.findIndex(l => l.productId === product.id);
    if (idx >= 0) {
      curr[idx] = { ...curr[idx], quantity: curr[idx].quantity + qty };
    } else {
      curr.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail || product.images?.[0],
        quantity: qty,
      });
    }
    this._lines$.next(curr);
    this.persist(curr);
  }

  setQuantity(productId: number, quantity: number){
    const current = [...this._lines$.value]
    const idx = current.findIndex(l => l.productId === productId)
    if(idx < 0) return
    if (quantity <=0){
      this.remove(productId)
      return
    }
    current[idx] = { ...current[idx], quantity: quantity}
    this._lines$.next(current)
    this.persist(current)
  }

  remove(productId: number) {
    const next = this._lines$.value.filter(l => l.productId !== productId);
    this._lines$.next(next);
    this.persist(next);
  }

  clear() {
    this._lines$.next([]);
    this.persist([]);
  }

  private changeQty(productId: number, delta: number) {
    const curr = [...this._lines$.value];
    const idx = curr.findIndex(l => l.productId === productId);
    if (idx < 0) return;
    const nextQty = curr[idx].quantity + delta;
    if (nextQty <= 0) {
      this.remove(productId);
      return;
    }
    curr[idx] = { ...curr[idx], quantity: nextQty };
    this._lines$.next(curr);
    this.persist(curr);
  }
}
