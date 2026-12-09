import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Pet, PetsApiResponse, PetInput, PetApiResponse } from '../models/pets';
import { AuthService } from '../../auth/services/auth.service';

// IMPORTANT: Change this string to run locally:
const PETS_API_URL = 'https://fur-babies-animal-shelter.onrender.com/api/pets/';
// const PETS_API_URL = 'http://localhost:3000/api/pets/';

@Injectable({ providedIn: 'root' })
export class PetService {
    private readonly http = inject(HttpClient);
    private readonly authService = inject(AuthService);

    getPets(filters?: { field: string; query: string }): Observable<Pet[]> {
    let params = new HttpParams();
    const trimmedQuery = filters?.query.trim() ?? '';

    if (trimmedQuery) {
        params = params.set('field', filters?.field || 'all');
        params = params.set('q', trimmedQuery);
    }

    return this.http
        .get<PetsApiResponse>(PETS_API_URL, { params })
        .pipe(map((response) => response.data.pets));
    }

    getPet(id: string): Observable<Pet> {
        return this.http
            .get<PetApiResponse>(PETS_API_URL + id)
            .pipe(map((response) => response.data.pet));
    }

    createPet(petInput: PetInput): Observable<Pet> {
        return this.http
            .post<PetApiResponse>(PETS_API_URL, petInput, {
                headers: this.authService.getAuthHeaders(),
            })
            .pipe(map((response) => response.data.pet));
    }

    updatePet(id: string, petInput: PetInput): Observable<Pet> {
        return this.http
            .patch<PetApiResponse>(`${PETS_API_URL}${id}`, petInput, {
                headers: this.authService.getAuthHeaders(),
            })
            .pipe(map((response) => response.data.pet));
    }

    deletePet(id: string): Observable<void> {
        return this.http.delete<void>(PETS_API_URL + id, {
            headers: this.authService.getAuthHeaders(),
        });
    }
}