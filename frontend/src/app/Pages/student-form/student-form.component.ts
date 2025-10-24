import { Component } from '@angular/core';
import { HeaderComponent } from '../home/Components/header/header.component';
import { DashboardComponent } from '../home/Components/dashboard/dashboard.component'
import { FormStudentComponent } from './Components/form-student/form-student.component';
@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [HeaderComponent, DashboardComponent, FormStudentComponent],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.css'
})
export class StudentFormComponent {

}
