import { Component } from '@angular/core';
import { HeaderComponent } from './Components/header/header.component';
import { DashboardComponent } from './Components/dashboard/dashboard.component';
import { WelcomeComponent } from './Components/welcome/welcome.component';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent, DashboardComponent, WelcomeComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
