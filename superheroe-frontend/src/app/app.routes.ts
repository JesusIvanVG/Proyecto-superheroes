import { Routes } from '@angular/router';
import { CatalogComponent } from './pages/catalog/catalog.component'; // Importa tu componente
import { AuthGuard } from './guards/auth.guard-guard';
import { UserRegistrationComponent } from './pages/user-registration/user-registration.component';
import { About } from './pages/about/about';
import { Login } from './pages/login/login';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { AddHeroComponent } from './pages/add-hero/add-hero.component';
import { HeroDetailsComponent } from './pages/hero-details/hero-details.component';
import { CartComponent } from './pages/cart/cart.component';

export const routes: Routes = [
{ path: 'catalog', component: CatalogComponent }, // canActivate: [AuthGuard]
{ path: 'hero/:id', component: HeroDetailsComponent },
{ path: 'cart', component: CartComponent }, // New E-commerce route
{ path: 'user-registration', component: UserRegistrationComponent },
{ path: 'add-hero', component: AddHeroComponent, canActivate: [AuthGuard] },
{ path: 'about', component: About },
{ path: 'login', component: Login },
{ path: 'favoritos', component: FavoritesComponent },
{ path: '', redirectTo: '/catalog', pathMatch: 'full' },
{ path: '**', component: CatalogComponent },
];
