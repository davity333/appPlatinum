import { Component } from '@angular/core';
import { HeaderComponent } from '../home/Components/header/header.component';
import { DashboardComponent } from '../home/Components/dashboard/dashboard.component';
import { GestionHomeworkComponent } from './Components/gestion-homework/gestion-homework.component';
@Component({
  selector: 'app-homework-form',
  standalone: true,
  imports: [HeaderComponent, DashboardComponent, GestionHomeworkComponent],
  templateUrl: './homework-form.component.html',
  styleUrl: './homework-form.component.css'
})
export class HomeworkFormComponent {

}
