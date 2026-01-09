
import { Injectable, signal, computed } from '@angular/core';

export interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  address: string;
  role: 'rider' | 'traveler' | 'both';
  car?: {
    model: string;
    trim: string;
    number: string;
    color: string;
  };
}

export interface Ride {
  id: string;
  hostId: string;
  hostName: string;
  source: string;
  destination: string;
  date: string;
  time: string;
  seats: number;
  availableSeats: number;
  description: string;
  status: 'open' | 'booked' | 'completed';
  price: number;
}

export interface Booking {
  id: string;
  rideId: string;
  travelerId: string;
  status: 'pending' | 'confirmed' | 'paid';
  paymentMethod?: 'cash' | 'online';
}

export interface ChatMessage {
  rideId: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Review {
  rideId: string;
  rating: number;
  comment: string;
}

@Injectable({
  providedIn: 'root'
})
export class StoreService {
  // Mock Initial User
  readonly currentUser = signal<User>({
    id: 'u1',
    name: 'Alex Johnson',
    email: 'alex@example.com',
    mobile: '555-0123',
    address: '123 Main St, Springfield',
    role: 'both',
    car: {
      model: 'Tesla Model 3',
      trim: 'Long Range',
      number: 'ABC-1234',
      color: 'White'
    }
  });

  // Mock Data
  private readonly _rides = signal<Ride[]>([
    {
      id: 'r1',
      hostId: 'u2',
      hostName: 'Sarah Conner',
      source: 'San Francisco',
      destination: 'Los Angeles',
      date: '2023-11-15',
      time: '08:00',
      seats: 3,
      availableSeats: 3,
      description: 'Heading down for the weekend. Smooth jazz playlist guaranteed. Plenty of trunk space.',
      status: 'open',
      price: 45
    },
    {
      id: 'r2',
      hostId: 'u3',
      hostName: 'Mike Ross',
      source: 'New York',
      destination: 'Boston',
      date: '2023-11-16',
      time: '09:30',
      seats: 2,
      availableSeats: 1,
      description: 'Business trip. Quick stop for coffee.',
      status: 'open',
      price: 30
    }
  ]);

  private readonly _bookings = signal<Booking[]>([]);
  private readonly _chats = signal<ChatMessage[]>([]);
  private readonly _reviews = signal<Review[]>([]);

  readonly rides = this._rides.asReadonly();
  readonly bookings = this._bookings.asReadonly();
  readonly chats = this._chats.asReadonly();
  readonly reviews = this._reviews.asReadonly();

  updateUser(updatedUser: User) {
    this.currentUser.set(updatedUser);
  }

  addRide(ride: Ride) {
    this._rides.update(rides => [ride, ...rides]);
  }

  updateRideStatus(rideId: string, status: 'open' | 'booked' | 'completed') {
    this._rides.update(rides => rides.map(r => r.id === rideId ? { ...r, status } : r));
  }

  bookRide(rideId: string) {
    const booking: Booking = {
      id: crypto.randomUUID(),
      rideId,
      travelerId: this.currentUser().id,
      status: 'confirmed' // Auto confirm for demo
    };
    this._bookings.update(b => [...b, booking]);
    
    // Decrease seats
    this._rides.update(rides => rides.map(r => {
      if (r.id === rideId) {
        return { ...r, availableSeats: r.availableSeats - 1 };
      }
      return r;
    }));
  }

  payForRide(bookingId: string, method: 'cash' | 'online') {
    this._bookings.update(bookings => bookings.map(b => 
      b.id === bookingId ? { ...b, status: 'paid', paymentMethod: method } : b
    ));
  }

  addReview(review: Review) {
    this._reviews.update(r => [...r, review]);
  }

  sendMessage(rideId: string, text: string) {
    const msg: ChatMessage = {
      rideId,
      senderId: this.currentUser().id,
      text,
      timestamp: Date.now()
    };
    this._chats.update(c => [...c, msg]);
  }
}
