import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthSer } from '../auth-ser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

    message='';
  email='';
  password='';
    
  constructor(private auth: AuthSer, private router: Router) {  }
      



  loginUser(){
    this.auth.login(this.email,this.password).subscribe({
      next: (response) => {
        this.message='Login Successful';
        console.log('Logged in:', response);
        this.router.navigate(['/hotels']);
      },
      error: (error) => {
        console.error(error);
        this.message='Invalid username or password';
      }
    });
  }
}
