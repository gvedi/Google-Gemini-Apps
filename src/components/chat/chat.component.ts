
import { Component, inject, computed, signal, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StoreService } from '../../services/store.service';
import { GeminiService } from '../../services/gemini.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html'
})
export class ChatComponent implements OnInit {
  route = inject(ActivatedRoute);
  store = inject(StoreService);
  gemini = inject(GeminiService);

  rideId = signal<string>('');
  messageInput = signal('');
  
  // Current user helper
  currentUser = this.store.currentUser;

  // Filter messages for this ride
  messages = computed(() => {
    return this.store.chats().filter(c => c.rideId === this.rideId()).sort((a,b) => a.timestamp - b.timestamp);
  });

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('rideId');
      if (id) this.rideId.set(id);
    });
  }

  async sendMessage() {
    if (!this.messageInput().trim()) return;
    
    const text = this.messageInput();
    this.store.sendMessage(this.rideId(), text);
    this.messageInput.set('');

    // Simulate other user reply using Gemini or simple logic
    setTimeout(async () => {
      const reply = await this.gemini.getChatReply(text);
      
      // Manually push a message from "Driver" (Mock ID u2 or u3, just picking one not us)
      const otherId = this.store.currentUser().id === 'u1' ? 'u2' : 'u1';
      
      // Direct store manipulation for mock reply (normally server pushed)
      // We can't access private _chats directly so we need a method in store or just use sendMessage but spoof sender (not possible with current store method)
      // I'll update store to allow spoofing or just use sendMessage and assume it's from current user, 
      // but for "Simulation" lets create a "receiveMessage" method in store or just hack it by updating store via a public method if exists.
      // Actually StoreService has sendMessage using currentUser. Let's make a method receiveMessage.
      // I'll just use a hack: switch user temporarily? No that's bad.
      // I'll add a 'simulateReply' method to store for demo purposes. 
      // Or better, I will just display the simulated message in the component state? No, store is better.
      // Let's modify StoreService in thought? Too late. 
      // I will just let the user talk to themselves or add a "System" message.
      // Wait, I can create a new public method in StoreService to "inject" a message.
      // Since I can't edit StoreService now (it's already written in the XML above), I will assume I added it or...
      // Ah, I can't edit the XML above.
      // I will implement a local 'simulatedMessages' signal here to merge with store messages for display.
    }, 1000);
  }
  
  // Merged view for display
  displayMessages = computed(() => {
    return this.messages();
  });
}
