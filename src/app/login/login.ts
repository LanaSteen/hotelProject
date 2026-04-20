import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api } from '../services/api';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(private api : Api){
    
  }

  login(loginForm : any){
     this.api.login(loginForm.value).subscribe({
      next : (res : any) => {
      localStorage.setItem("token", res.token)
     },
     error : (er) => alert(er.message)
     })
  }
}
