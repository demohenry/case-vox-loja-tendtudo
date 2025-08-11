import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CouponTagComponent } from './coupon-tag.component';

describe('CouponTagComponent', () => {
  let component: CouponTagComponent;
  let fixture: ComponentFixture<CouponTagComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CouponTagComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CouponTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
