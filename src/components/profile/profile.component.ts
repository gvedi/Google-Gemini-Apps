
import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StoreService, User } from '../../services/store.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './profile.component.html'
})
export class ProfileComponent {
  store = inject(StoreService);
  fb = inject(FormBuilder);
  
  profileForm: FormGroup;
  isSaved = signal(false);

  constructor() {
    const user = this.store.currentUser();
    
    this.profileForm = this.fb.group({
      name: [user.name, Validators.required],
      email: [user.email, [Validators.required, Validators.email]],
      mobile: [user.mobile, Validators.required],
      address: [user.address, Validators.required],
      role: [user.role, Validators.required],
      // Car details group
      carModel: [user.car?.model || ''],
      carTrim: [user.car?.trim || ''],
      carNumber: [user.car?.number || ''],
      carColor: [user.car?.color || '']
    });
  }

  onSubmit() {
    if (this.profileForm.valid) {
      const formVal = this.profileForm.value;
      
      const updatedUser: User = {
        id: this.store.currentUser().id,
        name: formVal.name,
        email: formVal.email,
        mobile: formVal.mobile,
        address: formVal.address,
        role: formVal.role,
        car: (formVal.role === 'rider' || formVal.role === 'both') ? {
          model: formVal.carModel,
          trim: formVal.carTrim,
          number: formVal.carNumber,
          color: formVal.carColor
        } : undefined
      };

      this.store.updateUser(updatedUser);
      this.isSaved.set(true);
      setTimeout(() => this.isSaved.set(false), 3000);
    }
  }

  get showCarDetails() {
    const role = this.profileForm.get('role')?.value;
    return role === 'rider' || role === 'both';
  }
}
