
import { Routes } from '@angular/router';
import { RideSearchComponent } from './components/ride-search/ride-search.component';
import { ProfileComponent } from './components/profile/profile.component';
import { RidePostComponent } from './components/ride-post/ride-post.component';
import { RideDetailComponent } from './components/ride-detail/ride-detail.component';
import { ChatComponent } from './components/chat/chat.component';
import { RideHistoryComponent } from './components/ride-history/ride-history.component';

export const routes: Routes = [
  { path: '', redirectTo: 'search', pathMatch: 'full' },
  { path: 'search', component: RideSearchComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'post', component: RidePostComponent },
  { path: 'ride/:id', component: RideDetailComponent },
  { path: 'chat/:rideId', component: ChatComponent },
  { path: 'history', component: RideHistoryComponent }
];
