import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { NotifyService } from '../../services/notify.service';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {
  public cartService = inject(CartService);
  public authService = inject(AuthService);
  private notify = inject(NotifyService);
  private router = inject(Router);

  removeItem(id: number) {
    this.cartService.removeFromCart(id);
    this.notify.show('Héroe removido del escuadrón', 'info');
  }

  checkout() {
    this.notify.show('¡Transacción Exitosa! Los héroes van en camino a su misión 🚀', 'success');
    this.cartService.clearCart();
    this.router.navigate(['/catalog']);
  }

  updateCart() {
    this.cartService.updateCart();
  }
}
