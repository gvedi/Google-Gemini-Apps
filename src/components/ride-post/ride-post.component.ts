
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StoreService, Ride } from '../../services/store.service';
import { GeminiService } from '../../services/gemini.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ride-post',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './ride-post.component.html'
})
export class RidePostComponent {
  fb = inject(FormBuilder);
  store = inject(StoreService);
  router = inject(Router);
  gemini = inject(GeminiService);

  postForm: FormGroup;
  isGenerating = signal(false);

  constructor() {
    this.postForm = this.fb.group({
      source: ['', Validators.required],
      destination: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
      seats: [3, [Validators.required, Validators.min(1)]],
      price: [20, [Validators.required, Validators.min(0)]],
      description: ['', Validators.required]
    });
  }

  async generateDescription() {
    const { source, destination, date } = this.postForm.value;
    if (source && destination) {
      this.isGenerating.set(true);
      const desc = await this.gemini.generateRideDescription(source, destination, date);
      this.postForm.patchValue({ description: desc });
      this.isGenerating.set(false);
    }
  }

  onSubmit() {
    if (this.postForm.valid) {
      const formVal = this.postForm.value;
      const currentUser = this.store.currentUser();
      
      const newRide: Ride = {
        id: crypto.randomUUID(),
        hostId: currentUser.id,
        hostName: currentUser.name,
        source: formVal.source,
        destination: formVal.destination,
        date: formVal.date,
        time: formVal.time,
        seats: formVal.seats,
        availableSeats: formVal.seats,
        description: formVal.description,
        status: 'open',
        price: formVal.price
      };

      this.store.addRide(newRide);
      this.router.navigate(['/search']);
    }
  }
}
