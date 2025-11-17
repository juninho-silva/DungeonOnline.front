import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  form = new FormGroup({
    email: new FormControl(''),
    password: new FormControl('')
  });

  constructor(private readonly authService: AuthService, private readonly router: Router) {}

  signin(): void {
    const username = this.form.get('email')?.value ?? '';
    const password = this.form.get('password')?.value ?? '';
    
    this.authService.login(username, password)
      .subscribe({
        next: (res) => {
          this.authService.saveToken(res.token);
          alert('Logado com sucesso!');
          this.router.navigate(['/home']);
        },
        error: () => alert('Login inválido')
      });
  }
}
