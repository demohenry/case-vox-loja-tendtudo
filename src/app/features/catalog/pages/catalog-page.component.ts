import { Component, OnInit, inject  } from '@angular/core';
import { AsyncPipe, CurrencyPipe, NgFor, NgIf } from '@angular/common';
import { ProductStore } from '../data/product.store';
import { CartStore } from '../../cart/data/cart.store';
import { SlugifyPipe } from '../../../pipes/slugify.pipe';
import { ButtonComponent } from "../../../components/button/button.component";


@Component({
  selector: 'app-catalog-page',
  standalone: true,
  imports: [NgIf, NgFor, AsyncPipe, SlugifyPipe, ButtonComponent],
  providers: [CurrencyPipe],
  templateUrl: './catalog-page.component.html',
  styleUrl: './catalog-page.component.scss'
})
export class CatalogPageComponent implements OnInit {

  store = inject(ProductStore);
  cart = inject(CartStore);
  currencyPipe = inject(CurrencyPipe);

  ngOnInit(): void {
    this.store.load()
  }

  addToCart(p: any, event?: Event) {
    this.cart.add(p, 1);

    if(event) {
      const btn = (event.currentTarget as HTMLElement)
      btn.classList.add('spinning')

    setTimeout(() => {
      btn.classList.remove('spinning');
      }, 400);
    }
  }

  getPriceParts(price: number | null | undefined) {
    const str = Number(price ?? 0).toFixed(2);
    const [int, dec] = str.split('.');
    return { int, decDot: ' ' + dec, decComma: ',' + dec };
  }
}
