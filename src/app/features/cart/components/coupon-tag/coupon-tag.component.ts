import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface CouponTag {
  code: string;
}

@Component({
  selector: 'app-coupon-tag',
  imports: [CommonModule],
  templateUrl: './coupon-tag.component.html',
  styleUrl: './coupon-tag.component.scss'
})
export class CouponTagComponent {

  @Input() coupon!: CouponTag | string;
  @Input() removable = true;

  @Output() remove = new EventEmitter<void>()

  get label(): string {
    return typeof this.coupon === 'string' ? this.coupon : this.coupon?.code ?? '';
  }

  onRemoveClick(){
    if (this.removable){
      this.remove.emit()
    }
  }
}
