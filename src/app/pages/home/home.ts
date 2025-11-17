import { Component } from '@angular/core';
import { Header } from '../../header/header';
import { Character } from '../../character/character';
import { Chat } from '../../chat/chat';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  imports: [ Header, Character, Chat ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  rollDice = () => {
    const result = Math.floor(Math.random() * 20) + 1;
    Swal.fire({
      title: `Você rolou um D20: ${result}`,
      imageUrl: 'https://cdn3.emoji.gg/emojis/d20.png',
      imageWidth: 64,
      imageHeight: 68,
      imageAlt: 'd20',
      draggable: true,    
    })
  }
}
