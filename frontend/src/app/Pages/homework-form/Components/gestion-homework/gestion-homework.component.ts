import { Component, OnInit } from '@angular/core'; // Solo OnInit aquí
import { tap } from 'rxjs';
import { HomeworkService } from '../../../home/Services/homework.service';
// --- ¡IMPORT CORREGIDO! ---
import { Ihomework, IhomeworkResponse } from '../../../home/Models/ihomework'; 
// --- FIN CORRECCIÓN ---
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-gestion-homework',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './gestion-homework.component.html',
  styleUrl: './gestion-homework.component.css'
})
export class GestionHomeworkComponent implements OnInit {
  homeworkForm: FormGroup;
  currentHomeworkId: number | null = null; 

  constructor(
    private homeworkService: HomeworkService, 
    private fb: FormBuilder
  ) {
    this.homeworkForm = this.fb.group({
        nameHomework: ['', Validators.required], 
        descriptionHomework: ['', Validators.required], 
        dateDelivery: ['', Validators.required],
        points: ['', [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit(): void {
    const idString = localStorage.getItem('homeworkId');
    if (!idString) {
      console.error("No se encontró ID en localStorage para editar.");
      return;
    }

    try {
      const id = parseInt(idString, 10);
      if (isNaN(id)) {
        throw new Error("ID inválido.");
      }
      this.currentHomeworkId = id; 
      console.log("Intentando obtener tarea con ID:", this.currentHomeworkId);

      // --- BLOQUE TAP CORREGIDO (Usa IhomeworkResponse) ---
      this.homeworkService.getById(this.currentHomeworkId).pipe(
        tap({ 
          next: (response: IhomeworkResponse) => { // <-- Usa IhomeworkResponse aquí
            if (response && response.data) { // <-- Usa response.data aquí
              console.log("Data fetched successfully", response.data);
              
              this.homeworkForm.patchValue({
                nameHomework: response.data.nameHomework,
                descriptionHomework: response.data.descriptionHomework,
                dateDelivery: response.data.dateDelivery, 
                points: response.data.points
              });
              console.log("Formulario después de patchValue:", this.homeworkForm.value);

            } else {
              console.warn("No se encontró tarea o la respuesta no tiene 'data'. ID:", this.currentHomeworkId, "Respuesta:", response);
              alert("No se encontró la tarea especificada o hubo un error en la respuesta.");
            }
          },
          error: (err) => {
            console.error("Error en la obtención de datos:", err);
            alert("Error al cargar los datos de la tarea.");
          }
        }) 
      ).subscribe();
      // --- FIN BLOQUE TAP CORREGIDO ---

    } catch (error) {
      console.error("Error al procesar ID:", idString, error);
    }
  } // Fin ngOnInit

  updateHomework() {
    if (this.currentHomeworkId === null || !this.homeworkForm.valid) { 
      alert("No hay tarea seleccionada o el formulario es inválido.");
      return;
    }
  
    const updatedHomework: Ihomework = this.homeworkForm.value; 
    
    console.log("Enviando actualización para ID:", this.currentHomeworkId, "con datos:", updatedHomework);

    this.homeworkService.updateHomework(this.currentHomeworkId, updatedHomework).pipe(
      tap({
        next: (response) => {
          console.log("Respuesta de actualización:", response);
          alert('Tarea actualizada con éxito');
          window.location.reload(); 
        },
        error: (error) => {
          console.error("Error al actualizar:", error);
          alert("Error al actualizar la tarea.");
        }
      })
    ).subscribe();
  } // Fin updateHomework
} // Fin Clase