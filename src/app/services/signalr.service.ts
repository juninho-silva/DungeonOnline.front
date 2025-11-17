import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';

@Injectable({
  providedIn: 'root'
})
export class SignalrService {
  constructor(private hubConnection: signalR.HubConnection) { }

  startConnection() {
    //this.hubConnection = new signalR.HubConnectionBuilder();
    //   .withUrl('https://localhost:7186/hub', { withCredentials: true })
    //   .withAutomaticReconnect()
    //   .build();

    // this.hubConnection
    //   .start()
    //   .then(() => console.log('connect with signalR initial'))
    //   .catch(err => console.log('error at connect with signalR:', err));
  }
  
  addReceiveMessageListener(callback: (user: string, message: string) => void) {
    this.hubConnection.on('ReceiveMessage', callback);
  }

  sendMessage(user: string, message: string) {
    this.hubConnection.invoke('SendMessage', user, message)
      .catch(err => console.error('Error the send message:', err))
  }
}
