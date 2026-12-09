import { Component, EventEmitter, inject, Input, OnChanges, Output, signal, SimpleChanges } from '@angular/core';
import { Pet, PetFilterCriteria } from '../../models/pets';
import { Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { AuthService } from '../../../auth/services/auth.service'; // For hidden buttons
import { PetService } from '../../services/pet.service';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { PetFilter } from '../pet-filter/pet-filter';


@Component({
    selector: 'app-pet-list',
    standalone: true,
    imports: [RouterLink, CurrencyPipe, PetFilter],
    templateUrl: './pet-list.html',
    styleUrl: 'pet-list.css',
})

export class PetList implements OnChanges {
    private readonly router = inject(Router);
    private readonly petService = inject(PetService);

    @Input() pets: Pet[] = [];
    @Input() isLoading = false;
    @Input() errorMessage = '';

    @Output() refreshRequested = new EventEmitter<void>();
    @Output() editRequested = new EventEmitter<Pet>();
    @Output() filterChanged = new EventEmitter<PetFilterCriteria>();

    deleteErrorMessage = signal('');
    successMessage = signal('');
    deletingId = signal<string | null>(null);

    protected authService = inject(AuthService); // For hidden buttons

    // Paginate:
    pageSize = 9;
    currentPage = signal(1);

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['pets']) {
            const maxPage = Math.max(1, Math.ceil(this.pets.length / this.pageSize));
            if (this.currentPage() > maxPage) {
                this.currentPage.set(1);
            }
        }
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
                    if (this.router.url === '/pets') {
                        this.refreshRequested.emit();
                    } else {
                        this.router.navigate(['/pets']);
                    }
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

    totalPages(): number {
        return Math.max(1, Math.ceil(this.pets.length / this.pageSize));
    }

    pagedPets(): Pet[] {
        const start = (this.currentPage() - 1) * this.pageSize;
        return this.pets.slice(start, start + this.pageSize);
    }

    pageNumbers(): number[] {
        return Array.from({ length: this.totalPages() }, (_, i) => i + 1);
    }

    goToPage(page: number): void {
        const clamped = Math.min(Math.max(1, page), this.totalPages());
        this.currentPage.set(clamped);
    }

    startItem(): number {
        if (this.pets.length === 0) {
            return 0;
        }
        return (this.currentPage() - 1) * this.pageSize + 1;
    }

    endItem(): number {
        return Math.min(this.currentPage() * this.pageSize, this.pets.length);
    }
}