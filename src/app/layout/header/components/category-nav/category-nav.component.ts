import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SlugifyPipe } from '../../../../pipes/slugify.pipe';
import { ProductStore } from '../../../../features/catalog/data/product.store';


@Component({
  selector: 'app-category-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, SlugifyPipe],
  templateUrl: './category-nav.component.html',
  styleUrls: ['./category-nav.component.scss'],
})
export class CategoryNavComponent implements OnInit {
  store = inject(ProductStore);

  ngOnInit() {
    this.store.load();
  }
}
