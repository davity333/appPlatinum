import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Isubject } from '../Models/isubject';
@Injectable({
  providedIn: 'root'
})
export class SubjectService {
  private apiUrl = 'http://localhost:5000/api/subject';

  constructor(private http:HttpClient) { }

  getSubjects(): Observable<Isubject[]> {
    return this.http.get<Isubject[]>(this.apiUrl);
  }
}
