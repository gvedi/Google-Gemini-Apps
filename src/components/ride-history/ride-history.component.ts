
import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StoreService } from '../../services/store.service';

@Component({
  selector: 'app-ride-history',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './ride-history.component.html'
})
export class RideHistoryComponent {
  store = inject(StoreService);
  currentUser = this.store.currentUser;

  hostedRides = computed(() => 
    this.store.rides().filter(r => r.hostId === this.currentUser().id)
  );

  bookedRides = computed(() => {
    const myBookings = this.store.bookings().filter(b => b.travelerId === this.currentUser().id);
    return myBookings.map(b => {
      const ride = this.store.rides().find(r => r.id === b.rideId);
      return { booking: b, ride };
    }).filter(item => !!item.ride);
  });
}
