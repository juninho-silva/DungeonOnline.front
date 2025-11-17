import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-create-account',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './create-account.html',
  styleUrl: './create-account.css'
})
export class CreateAccount {
  accountForm = new FormGroup({
    username: new FormControl(''),
    emailAddress: new FormControl(''),
    password: new FormControl(''),
  });

  constructor(private readonly authService: AuthService) {}

  register(): void {
    const account = {
      username: this.accountForm.get('username')?.value,
      email: this.accountForm.get('emailAddress')?.value,
      password: this.accountForm.get('password')?.value
    }

    this.authService.createAccount(account)
      .subscribe({
        next: (res) => {
          this.authService.saveToken(res.token);
          Swal.fire({
            title: `Cadastrado com sucesso!`,
            draggable: true, 
            icon: 'success'   
          })
        },
        error: () => Swal.fire({
            title: `Falha ao cadastrar!`,
            draggable: true, 
            icon: 'error'   
          })
      });
  }
}
