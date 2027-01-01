import { Component, HostListener, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PRODUCTS_LIST,
  ProductItem,
  QUALITY_PROMISES,
  SITE_INFO,
} from '../../data/site-data';

@Component({
  selector: 'sjs-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent {
  readonly site = SITE_INFO;
  readonly allProducts = PRODUCTS_LIST;
  readonly qualityPromises = QUALITY_PROMISES;

  activeCategory = signal<'all' | 'chilli' | 'spices'>('all');
  selectedProduct = signal<ProductItem | null>(null);

  filteredProducts = computed(() => {
    const category = this.activeCategory();
    if (category === 'all') {
      return this.allProducts;
    }
    return this.allProducts.filter((p) => p.category === category);
  });

  setCategory(category: 'all' | 'chilli' | 'spices'): void {
    this.activeCategory.set(category);
  }

  openDetails(product: ProductItem): void {
    this.selectedProduct.set(product);
    document.body.style.overflow = 'hidden';
  }

  closeDetails(): void {
    this.selectedProduct.set(null);
    document.body.style.overflow = '';
  }

  getWhatsAppLink(product: ProductItem): string {
    const msg = encodeURIComponent(
      `Namaste! I would like to enquire/order ${product.name} (${product.netWeight}).`
    );
    return `https://wa.me/${this.site.whatsappNumber}?text=${msg}`;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.selectedProduct()) {
      this.closeDetails();
    }
  }
}