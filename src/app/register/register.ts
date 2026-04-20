import { Component } from '@angular/core';
import { Api } from '../services/api';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  constructor(
    private api: Api,
    private router: Router,
  ) {}

  register(registerForm: any) {
    this.api.register(registerForm.value).subscribe({
      next: (res: any) => {
        this.router.navigateByUrl('/login');
      },
      error: (er) => alert(er.message),
    });
  }
}
