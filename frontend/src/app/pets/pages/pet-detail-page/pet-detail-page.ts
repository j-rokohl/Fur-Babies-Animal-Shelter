import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { Pet } from '../../models/pets';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';
import { AuthService } from '../../../auth/services/auth.service';


@Component({
  selector: 'app-pet-detail-page',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './pet-detail-page.html',
  styleUrl: './pet-detail-page.css',
})
export class PetDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly petService = inject(PetService);
  protected readonly authService = inject(AuthService);

  pet = signal<Pet | null>(null);
  isLoading = signal(true);
  errorMessage = signal('');
  deleteErrorMessage = signal('');
  successMessage = signal('');
  deletingId = signal<string | null>(null);

  private petId = '';

  ngOnInit(): void {
    this.petId = this.route.snapshot.paramMap.get('id') ?? '';
    if (!this.petId) {
      this.errorMessage.set('The pet ID is missing from this address.');
      this.isLoading.set(false);
      return;
    }
    this.loadPet();
  }

  loadPet(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');
    this.petService
      .getPet(this.petId)
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (pet) => this.pet.set(pet),
        error: (error: unknown) => this.errorMessage.set(this.getErrorMessage(error)),
      });
  }

  deletePet(pet: Pet): void {
    const confirmed = window.confirm('Delete "' + pet.name + '"? This cannot be undone.');
    if (!confirmed) {
      return;
    }

    this.deletingId.set(pet._id ?? null);
    this.deleteErrorMessage.set('');
    this.successMessage.set('');

    this.petService
      .deletePet(pet._id)
      .pipe(finalize(() => this.deletingId.set(null)))
      .subscribe({
        next: () => {
          this.router.navigate(['/pets']);
        },
        error: (error: unknown) => this.deleteErrorMessage.set(this.getErrorMessage(error)),
      });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 400 || error.status === 404) {
        return 'The API could not find a pet with this ID.';
      }
      return 'The pet request failed (HTTP ' + error.status + ').';
    }
    return 'The pet could not be loaded. Please try again.';
  }
}