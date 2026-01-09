
import { Component, inject, signal, computed } from '@angular/core';
import { StoreService } from '../../services/store.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ride-search',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './ride-search.component.html'
})
export class RideSearchComponent {
  store = inject(StoreService);
  
  // Search State
  fromLoc = signal('');
  toLoc = signal('');
  date = signal('');
  
  // Compact Mode State
  isSearchExpanded = signal(true);

  // Computed Filtered Rides
  filteredRides = computed(() => {
    const rides = this.store.rides();
    const from = this.fromLoc().toLowerCase();
    const to = this.toLoc().toLowerCase();
    const date = this.date();

    return rides.filter(ride => {
      const matchFrom = !from || ride.source.toLowerCase().includes(from);
      const matchTo = !to || ride.destination.toLowerCase().includes(to);
      const matchDate = !date || ride.date === date;
      const isOpen = ride.status === 'open';
      return matchFrom && matchTo && matchDate && isOpen;
    });
  });

  toggleSearch() {
    this.isSearchExpanded.update(v => !v);
  }
}
