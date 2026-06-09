import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeroesService, Heroe } from '../../services/heroes.service';
import { AuthService } from '../../services/auth.service';
import { NotifyService } from '../../services/notify.service';

@Component({
  selector: 'app-hero-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './hero-details.component.html',
  styleUrls: ['./hero-details.component.scss']
})
export class HeroDetailsComponent implements OnInit {
  hero: Heroe | null = null;
  loading: boolean = true;
  isEditing: boolean = false;
  editData: Partial<Heroe> = {};

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private heroesService = inject(HeroesService);
  public authService = inject(AuthService);
  private notify = inject(NotifyService);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadHero(Number(id));
    }
  }

  loadHero(id: number) {
    this.heroesService.getHeroeById(id).subscribe({
      next: (data) => {
        this.hero = data;
        this.loading = false;
      },
      error: (err) => {
        this.notify.show('Error al cargar el héroe', 'error');
        this.router.navigate(['/catalog']);
      }
    });
  }

  get fullImagePath(): string {
    if (!this.hero || !this.hero.imagen_url) return 'assets/images/Placeholder.png';
    const img = this.hero.imagen_url;
    if (img.startsWith('http')) return img;
    return `assets/images/${img}`;
  }

  toggleEdit() {
    this.isEditing = !this.isEditing;
    if (this.isEditing && this.hero) {
      // Create a copy for editing
      this.editData = { ...this.hero };
    }
  }

  saveEdit() {
    if (this.hero && this.hero.id) {
      this.heroesService.updateHero(this.hero.id, this.editData).subscribe({
        next: () => {
          this.notify.show('¡Héroe actualizado correctamente!', 'success');
          this.hero = { ...this.hero, ...this.editData } as Heroe;
          this.isEditing = false;
        },
        error: (err) => {
          this.notify.show('Error al actualizar: Debes iniciar sesión', 'error');
        }
      });
    }
  }

  deleteHero() {
    if (confirm(`¿Estás seguro de que deseas ELIMINAR a ${this.hero?.nombre} de la base de datos?`)) {
      if (this.hero && this.hero.id) {
        this.heroesService.deleteHero(this.hero.id).subscribe({
          next: () => {
            this.notify.show('Héroe eliminado permanentemente', 'info');
            this.router.navigate(['/catalog']);
          },
          error: (err) => {
            this.notify.show('Error al eliminar: Debes iniciar sesión', 'error');
          }
        });
      }
    }
  }
}
