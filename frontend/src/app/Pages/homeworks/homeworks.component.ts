import { Component } from '@angular/core';
import { HeaderComponent } from '../home/Components/header/header.component';
import { DashboardComponent } from '../home/Components/dashboard/dashboard.component';
import { HomeworksListComponent } from './Components/homeworks-list/homeworks-list.component';
@Component({
  selector: 'app-homeworks',
  standalone: true,
  imports: [HeaderComponent, DashboardComponent, HomeworksListComponent],
  templateUrl: './homeworks.component.html',
  styleUrl: './homeworks.component.css'
})
export class HomeworksComponent {

}
