import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Istudent } from '../Models/istudent';
@Injectable({
  providedIn: 'root'
})
export class StudentService {

  constructor(private http: HttpClient) { }
  private apiUrl = 'http://localhost:5000/api/student';

  getStudent(): Observable<Istudent[]> {
      return this.http.get<Istudent[]>(this.apiUrl);
    }

    addStudent(student: Istudent): Observable<Istudent>{
      return this.http.post<Istudent>(this.apiUrl, student);
    }

    updateStudent(id:number, student: Istudent): Observable<Istudent>{
      return this.http.put<any>(`http://localhost:5050/api/student/${id}`,student); 
    }

    deleteStudent(idstudents: number): Observable<any>{
      return this.http.delete(`${this.apiUrl}/${idstudents}`);
    }
  }
