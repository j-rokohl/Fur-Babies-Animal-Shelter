import { Component, DestroyRef, EventEmitter, Output, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { PetFilterCriteria } from '../../models/pets';

@Component({
  selector: 'app-pet-filter',
  standalone: true,
  templateUrl: './pet-filter.html',
  styleUrl: './pet-filter.css',
})
export class PetFilter {
  @Output() filterChange = new EventEmitter<PetFilterCriteria>();

  private destroyRef = inject(DestroyRef);
  private searchInput$ = new Subject<string>();

  selectedField = signal('all');
  searchText = signal('');

  constructor() {
    this.searchInput$
      .pipe(
        debounceTime(250),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((text) => {
        this.searchText.set(text);
        this.emitFilter();
      });
  }

  onFieldChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    this.selectedField.set(select.value);
    this.emitFilter();
  }

  onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchInput$.next(input.value);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.emitFilter();
  }

  clearFilters(): void {
    this.selectedField.set('all');
    this.searchText.set('');
    this.searchInput$.next('');
    this.emitFilter();
  }

  private emitFilter(): void {
    this.filterChange.emit({
      field: this.selectedField(),
      query: this.searchText().trim(),
    });
  }
}