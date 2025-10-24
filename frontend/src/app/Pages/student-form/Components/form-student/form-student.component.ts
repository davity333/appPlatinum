import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { StudentService } from '../../../student/Services/student.service';
import { tap } from 'rxjs';
import { Istudent } from '../../../student/Models/istudent';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-form-student',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form-student.component.html',
  styleUrl: './form-student.component.css'
})
export class FormStudentComponent {
  student : FormGroup
  studentList: Istudent[] = [];
  idStudents: number =0;
  nombre: string = '';
  edad: number = 0;
  matricula: string = '';
  buttons: boolean = false;

  constructor(private fb: FormBuilder, private studentService: StudentService){
    this.student = this.fb.group({
      nombre: ['', Validators.required],
      edad: ['', Validators.required],
      matricula: ['', Validators.required]})
  }

  ngOnInit(): void {
    this.studentService.getStudent().pipe(tap({
      next:(response)=>{
      if(response){
        this.studentList=response;
      }else{
        alert('No hay datos')
      }
    },
      error:(error)=>{
        console.error(error)
      }
    })).subscribe();
}

  agregarEstudiante(){
    if (this.student.invalid) {
      alert("Datos incompletos.");
      console.log(this.student.value);
    } else {
      console.log(this.student.value);
      this.studentService.addStudent(this.student.value).pipe(tap({
        next(response){
          if (response) {
            alert('Estudiante agregado exitosamente');
            console.log(response)
            location.reload();
          } else {
            alert('Hubo un error al agregar el estudiante');
            console.log(response)
          }
        },
        error(err) {
          console.error('Error', err);
          if(err.status === 500){
            alert('Esta matricula ya existe'); 
          }
        }
      })).subscribe();
      this.student.reset();
    }
  }

  updateStudent() {
    this.studentService.updateStudent(this.idStudents, this.student.value).pipe(tap({
      next(response){
        if(response){
          alert('Estudiante actualizado')
          location.reload();
        } else{
          alert('Hubo un error al actualizar el estudiante')
          console.log(response)
        }
      },
      error(error){
        console.error(error)
        alert("Error al actualizar")
      }
    })).subscribe()
  }

  deleteStudent(id: number){
    this.studentService.deleteStudent(id).pipe(tap({
      next(response){
        if(response){
          location.reload();
          alert('Estudiante eliminado')
          }else{
            alert('No se pudo eliminar el estudiante')
          }
        },
        error(error){
          console.error(error)
        }
      })).subscribe()
  }

  updateInput(i:number, id:number){
    this.idStudents = this.studentList[i].idstudents
    this.nombre = this.studentList[i].nombre;
    this.edad = this.studentList[i].edad;
    this.matricula = this.studentList[i].matricula;
    this.buttons = true;
  }

  cancelButton(){
    this.buttons = false;
    this.student.reset();
  }
}

