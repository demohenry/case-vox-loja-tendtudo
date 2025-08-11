import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { UserStore } from '../../../account/data/user.store';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from "../../../../components/button/button.component";
import { CouponTagComponent } from "../coupon-tag/coupon-tag.component";


type CouponType = 'FREESHIP' | 'PERCENT';

interface Coupon {
  code: string;
  type: CouponType;
  value?: number;
}

@Component({
  selector: 'app-order-summary',
  imports: [CommonModule, FormsModule, ButtonComponent, CouponTagComponent],
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.scss'
})

export class OrderSummaryComponent implements OnInit {
  @Input() totalAmount: number = 0;
  @Input() totalItems: number = 0;


  baseShipping = 40
  freeShippingMin = 200

  cuponCode = ''
  couponApplied = false;
  couponError = ''

  private couponCatalog: Record<string, Coupon> = {
    FRETEGRATIS: {
      code: 'FRETEGRATIS',
      type: 'FREESHIP'
     },
    CUPOM10: {
      code: 'CUPOM10',
      type: 'PERCENT',
      value: 10
    },
    DESCONTO20: {
      code: 'DESCONTO20',
      type: 'PERCENT',
      value: 20
    }
  };

  applied: Coupon[] = []

  ngOnInit() {
    const saved = sessionStorage.getItem('applied_coupons');
    if (saved) {
      try {
        this.applied = JSON.parse(saved) as Coupon[];
      } catch {
        this.applied = [];
      }
    }
  }

  private userStore = inject(UserStore)
  private router = inject(Router)

  onChooseMoreProducts() {
    this.router.navigateByUrl('/catalog')
  }

  async onContinueToPay(){
    const isLogged = await firstValueFrom(this.userStore.isLoggedIn$)
    if(isLogged){
      this.router.navigateByUrl('/checkout')
    } else {
      this.router.navigate(['/account/login'], {
        queryParams: {returnUrl: '/checkout'}
      })
    }
  }

  private norm(s: string) {
    return(s ?? '').trim().toUpperCase()
  }

  private hasFreeShipByCoupon() {
    return this.applied.some(c => c.type === 'FREESHIP')
  }

  private hasFreeShippingByMinimumPrice(): boolean {
    return this.totalAmount >= this.freeShippingMin
  }

  get shippingCost(): number {
    if (this.hasFreeShipByCoupon() || this.hasFreeShippingByMinimumPrice()) return 0;
    return this.baseShipping;
  }

  get discountAmount(): number {
    const percent = this.applied
      .filter(c => c.type === 'PERCENT' && (c.value ?? 0) > 0)
      .reduce((sum, c) => sum + (c.value as number), 0);

    const safePercent = Math.max(0, Math.min(percent, 100));

    return this.totalAmount * (safePercent / 100);
  }

  get grandTotal(): number {
    const total = this.totalAmount - this.discountAmount + this.shippingCost
    return Math.max(total, 0)
  }

  private saveCouponsToSessions() {
    sessionStorage.setItem('applied_coupons', JSON.stringify(this.applied))
  }

  applyCoupon() {
    this.couponError = ''
    const code = this.norm(this.cuponCode)

    if(!code) {
      this.couponApplied = false;
      this.couponError = 'Informe um cupom'
      return
    }

    const found = this.couponCatalog[code]
    if(!found) {
      this.couponError = 'Cupom Inválido'
      return
    }

    if (this.applied.some(c => c.code === found.code)) {
      this.couponApplied = true;
      this.couponError = 'Cupom já aplicado';
      return;
    }

    this.applied.push(found);
    this.cuponCode = '';
    this.saveCouponsToSessions();
  }

  clearCoupon() {
    this.cuponCode = '';
    this.couponApplied = false;
    this.couponError = '';
  }

  removeCoupon(index: number) {
    this.applied.splice(index, 1)
    this.saveCouponsToSessions()
  }
}
