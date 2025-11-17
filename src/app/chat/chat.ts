import { Component, OnInit } from '@angular/core';
import { SignalrService } from '../services/signalr.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class Chat implements OnInit {
  message = '';
  messages: string[] = [];

  constructor(private readonly signalRService: SignalrService) {}

  ngOnInit(): void {
    this.signalRService.startConnection();
    this.signalRService.addReceiveMessageListener((user, msg) => {
      this.messages.push(`${user}: ${msg}`);
    });
  }

  send() {
    this.signalRService.sendMessage('Usuário', this.message);
    this.message = '';
  }  
}
