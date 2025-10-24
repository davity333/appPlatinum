import { Component } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(private router: Router) {}
  goToDashboard() {
    this.router.navigate(['/']);
  }

  alumnos(){
    this.router.navigate(['/student']);
  }

  home(){
    this.router.navigate(['/home']);
  }

}
