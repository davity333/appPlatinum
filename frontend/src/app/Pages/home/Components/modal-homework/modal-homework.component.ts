import { Component } from '@angular/core';
import { Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HomeworkService } from '../../Services/homework.service';
import { tap } from 'rxjs';
import { response } from 'express';

@Component({
  selector: 'app-modal-homework',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './modal-homework.component.html',
  styleUrl: './modal-homework.component.css'
})
export class ModalHomeworkComponent {
  @Output() close = new EventEmitter<void>();
  homeworkForm: FormGroup;

  constructor(private fb: FormBuilder, private homeworkService: HomeworkService) {
    this.homeworkForm = this.fb.group({
      nameHomework: ['', Validators.required],
      descriptionHomework: ['', Validators.required],
      dateDelivery: ['', Validators.required],
      points: ['', [Validators.required, Validators.min(1)]]
    });
  }

  closeModal() {
    this.close.emit();
  }

  agregarTarea() {
    console.log('agregar tarea');
    console.log(this.homeworkForm.value)
    if(this.homeworkForm.valid){
      this.homeworkService.addHomework(this.homeworkForm.value).pipe(tap({
        next(response){
          console.log(response)
          if(response){
            window.location.reload();
            alert("se añadio la tarea"+response)
          }
          
        },
        error(err){
          console.log("Algo salio mal")
          alert("No se pudo añadir la tarea")
          
        }
      })).subscribe()
    }else{
      alert("Campos incompletos")
    }
  }

}
