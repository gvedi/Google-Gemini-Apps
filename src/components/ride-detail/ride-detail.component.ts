
import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { StoreService, Ride, Booking } from '../../services/store.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ride-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './ride-detail.component.html'
})
export class RideDetailComponent {
  route = inject(ActivatedRoute);
  store = inject(StoreService);
  
  rideId = signal<string>('');
  showPaymentModal = signal(false);
  showReviewModal = signal(false);
  
  reviewRating = signal(5);
  reviewComment = signal('');

  constructor() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) this.rideId.set(id);
    });
  }

  ride = computed(() => this.store.rides().find(r => r.id === this.rideId()));
  
  // Check if current user has a booking
  myBooking = computed(() => 
    this.store.bookings().find(b => b.rideId === this.rideId() && b.travelerId === this.store.currentUser().id)
  );

  isHost = computed(() => this.ride()?.hostId === this.store.currentUser().id);

  bookRide() {
    if (this.ride()) {
      this.store.bookRide(this.rideId());
    }
  }

  // Case 4: Host marks as Booked (or Completed)
  markStatus(status: 'booked' | 'completed') {
    this.store.updateRideStatus(this.rideId(), status);
  }

  // Case 6: Payment
  processPayment(method: 'cash' | 'online') {
    const booking = this.myBooking();
    if (booking) {
      this.store.payForRide(booking.id, method);
      this.showPaymentModal.set(false);
    }
  }

  // Case 5: Review
  submitReview() {
    this.store.addReview({
      rideId: this.rideId(),
      rating: this.reviewRating(),
      comment: this.reviewComment(),
      reviewerId: this.store.currentUser().id
    });
    this.showReviewModal.set(false);
  }
}
