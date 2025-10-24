import { Component } from '@angular/core';
import { SubjectService } from '../../Services/subject.service';
import { tap } from 'rxjs';
import { Ihomework } from '../../Models/ihomework';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeworkService } from '../../Services/homework.service';
import { ModalHomeworkComponent } from '../modal-homework/modal-homework.component';
@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [CommonModule, ModalHomeworkComponent],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent implements OnInit{
  constructor(private homeworkService: HomeworkService){}
  homework: Ihomework[]=[];
  showModal: boolean = false;
  lenghtHomeworks: number = 0;

  ngOnInit(): void {
    this.homeworkService.getHomework().pipe(
      tap({
        next: (response) => {
          if (response) {
            this.homework = response;
            this.lenghtHomeworks = this.homework.length;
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

  openModal(){
    this.showModal = true;
  }

  closeModal(){
    this.showModal = false;
  }
}
