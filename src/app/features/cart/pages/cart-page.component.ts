import { CommonModule, CurrencyPipe, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CartStore } from '../data/cart.store';
import { ProductStore } from '../../catalog/data/product.store';
import { combineLatest, firstValueFrom, map } from 'rxjs';
import { UserStore } from '../../account/data/user.store';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OrderSummaryComponent } from "../components/order-summary/order-summary.component";
import { ButtonComponent } from "../../../components/button/button.component";


@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, FormsModule, OrderSummaryComponent, ButtonComponent],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss'
})
export class CartPageComponent {

  cart = inject(CartStore)
  products = inject(ProductStore)

  private user = inject(UserStore)
  private router = inject(Router)

  constructor(){
    this.products.load()
  }

  cartView$ = combineLatest([
    this.cart.lines$,
    this.products.productMap$
    ]).pipe(
    map(([lines, mapById]) => {
    const items = lines.map(line => {
      const prod = mapById.get(line.productId);
      const maxQty = Math.min(prod?.stock ?? 20, 50)
      const options = Array.from({ length: Math.max(1, maxQty) }, (_, i) => i + 1)

      return {
        ...line,
        title: prod?.title ?? '(Produto)',
        description: prod?.description ?? '',
        image: prod?.thumbnail || prod?.images?.[0],
        category: prod?.category ?? '',
        discountPercentage: prod?.discountPercentage ?? null,
        subtotal: line.price * line.quantity,
        options,
      };
    });

    const totalItems = lines.reduce((sum, l) => sum + l.quantity, 0);
    const totalAmount = items.reduce((sum, i) => sum + i.subtotal, 0);

    return { items, totalItems, totalAmount };
    })
  );

  trackById = (_: number, l: any) => l.productId;

  onQuantityChange(productId: number, quantity: number) {
    this.cart.setQuantity(productId, Number(quantity))
  }

  removeLine(productId: number){
    this.cart.remove(productId)
  }

  getPriceParts(price: number | null | undefined) {
    const str = Number(price ?? 0).toFixed(2);
    const [int, dec] = str.split('.');
    return { int, decDot: ' ' + dec, decComma: ',' + dec };
  }

  async continueToPayment(){
    const isLogged = await firstValueFrom(this.user.isLoggedIn$)
    if(isLogged) {
      this.router.navigateByUrl('/checkout')
    } else {
      this.router.navigate(['/account/login'], {queryParams: { returnUrl: '/checkout'}})
    }
  }

  backToCatalog() {
    this.router.navigateByUrl('/catalog')
  }
}
