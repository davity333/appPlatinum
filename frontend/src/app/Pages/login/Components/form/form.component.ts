import { Component } from '@angular/core';
import {FormControl, FormGroup, Validators, ReactiveFormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  form: FormGroup;
  loading = false;
  user:string = "ali"
  password:string = "arquitectura"

  constructor(private navegar: Router) {
    this.form = new FormGroup({
      user: new FormControl('', [Validators.required, Validators.minLength(3)]),
      password: new FormControl('', [Validators.required, Validators.minLength(5)]),
    });
  }

  register() {
    if (this.form.valid) {
      const inputUser = this.form.value.user;
      const inputPassword = this.form.value.password;
  
      if (inputUser === this.user && inputPassword === this.password) {
        this.loading = true;
        setTimeout(() => {
          this.loading = false;
          this.navegar.navigate(['/home']);
        }, 1000);
      } else {
        this.loading = true;
        setTimeout(() => {
          this.loading = false;
          setTimeout(() => {
            alert("Datos incorrectos");
          }, 0); 
        }, 1000);
      }
    } else {
      this.loading = true;
      setTimeout(() => {
        this.loading = false;
        setTimeout(() => {
          alert("Formulario inválido");
        }, 0);
      }, 1000);
    }
  }
  
  
}
