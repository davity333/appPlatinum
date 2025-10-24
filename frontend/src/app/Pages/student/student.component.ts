import { Component } from '@angular/core';
import { HeaderComponent } from '../home/Components/header/header.component';
import { DashboardComponent } from '../home/Components/dashboard/dashboard.component';
import { StudentsListComponent } from './Components/students-list/students-list.component';
@Component({
  selector: 'app-student',
  standalone: true,
  imports: [HeaderComponent, DashboardComponent, StudentsListComponent],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {

}
