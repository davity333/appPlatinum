import { Component } from '@angular/core';
import { StudentService } from '../../Services/student.service';
import { OnInit } from '@angular/core';
import { tap } from 'rxjs';
import { Istudent } from '../../Models/istudent';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-students-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './students-list.component.html',
  styleUrl: './students-list.component.css'
})
export class StudentsListComponent implements OnInit {
  constructor(private studentService: StudentService){}
  student :Istudent[]= []


  ngOnInit(): void {
      this.studentService.getStudent().pipe(tap({
        next:(response)=>{
        if(response){
          this.student=response;
        }else{
          alert('No hay datos')
        }
      },
        error:(error)=>{
          console.error(error)
        }
      })).subscribe();
}
}
