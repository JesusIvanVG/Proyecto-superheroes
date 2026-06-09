import { Injectable, signal, computed } from '@angular/core';
import { Heroe } from './heroes.service';

export interface CartItem {
  hero: Heroe;
  hours: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  cartItems = signal<CartItem[]>([]);

  constructor() {
    const saved = localStorage.getItem('cartItems');
    if (saved) {
      try {
        this.cartItems.set(JSON.parse(saved));
      } catch (e) {}
    }
  }

  private saveCart() {
    localStorage.setItem('cartItems', JSON.stringify(this.cartItems()));
  }

  // Computed properties
  totalItems = computed(() => this.cartItems().reduce((sum, item) => sum + item.hours, 0));
  
  subtotal = computed(() => {
    return this.cartItems().reduce((sum, item) => {
      const price = item.hero.precio ? parseFloat(item.hero.precio as any) : 100;
      return sum + (price * item.hours);
    }, 0);
  });

  totalWithCurrency = computed(() => {
    const baseTotal = this.subtotal() * 1.10; // 10% Tax
    return baseTotal;
  });

  addToCart(hero: Heroe, hours: number = 1) {
    const current = this.cartItems();
    const existing = current.find(item => item.hero.id === hero.id);
    
    if (existing) {
      existing.hours += hours;
      this.cartItems.set([...current]);
    } else {
      this.cartItems.set([...current, { hero, hours }]);
    }
    this.saveCart();
  }

  removeFromCart(heroId: number) {
    this.cartItems.set(this.cartItems().filter(item => item.hero.id !== heroId));
    this.saveCart();
  }

  clearCart() {
    this.cartItems.set([]);
    this.saveCart();
  }

  updateCart() {
    this.cartItems.set([...this.cartItems()]);
    this.saveCart();
  }

  formatPrice(price: number | string): string {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return `$${numPrice.toFixed(2)} MXN`;
  }
}
