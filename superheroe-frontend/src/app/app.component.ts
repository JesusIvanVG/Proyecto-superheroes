import { Component, signal,inject } from '@angular/core';
import { RouterOutlet,RouterLink,Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { AuthService } from './services/auth.service';
import { NotifyService } from './services/notify.service';
import { CartService } from './services/cart.service';

@Component({
selector: 'app-root',
standalone: true,
imports: [CommonModule, RouterOutlet, RouterLink],
templateUrl: './app.component.html',
styleUrl: './app.component.scss'
})
export class AppComponent {
protected readonly title = signal('superheroes App');
// Inyectamos el servicio
authService = inject(AuthService);
private router = inject(Router);
public notify = inject(NotifyService);
public cartService = inject(CartService);

// Podrías usar esto para cambiar el menú si el usuario está logueado
isLoggedIn: boolean = false;

constructor() {
// Aquí podrías verificar si hay un token en el localStorage al iniciar
this.isLoggedIn = !!localStorage.getItem('token');
}

logout() {
localStorage.removeItem('token');
this.isLoggedIn = false;
// Redirigir al login
this.authService.logout();
this.router.navigate(['/login']);
}

}
