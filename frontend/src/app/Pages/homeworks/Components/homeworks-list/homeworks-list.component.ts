import { Component } from '@angular/core';
import { HomeworkService } from '../../../home/Services/homework.service';
import { Ihomework } from '../../../home/Models/ihomework';
import { tap } from 'rxjs';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-homeworks-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './homeworks-list.component.html',
  styleUrl: './homeworks-list.component.css'
})
export class HomeworksListComponent implements OnInit{
  constructor(private homeworkService: HomeworkService, private navegar:Router){}
  homework: Ihomework[]=[];

  ngOnInit(): void {
    this.homeworkService.getHomework().pipe(
      tap({
        next: (response) => {
          if (response) {
            this.homework = response;
            console.log("Data fetched successfully",response);
          } else {
            console.log("No data found");
            alert("NoSubject");
          }
        },
        error: (err) => {
          alert("Error in fetching data");
        }
      })
    ).subscribe();
  }

  selectId(id: number){
    alert("id selected"+id);
    //guardar el id en el localstorage
    localStorage.setItem("homeworkId", JSON.stringify(id));
    this.navegar.navigate(['homework/Edit/id']);
  }

  deleteHomework(id: number){
    this.homeworkService.deleteHomework(id).pipe(
      tap({
        next: (response) => {
          if (response) {
            console.log("Data deleted successfully",response);
            alert("Tarea eliminado correctamente")
            this.ngOnInit();
          } else {
            console.log("No data found");
            alert("No data found to delete");
          }
        },
        error: (err) => {
          alert("Error in deleting data");
        }
      })
    ).subscribe();
  }
}
