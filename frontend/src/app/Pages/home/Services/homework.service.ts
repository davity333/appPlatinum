import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ihomework, IhomeworkResponse } from '../Models/ihomework';
@Injectable({
  providedIn: 'root'
})
export class HomeworkService {
  private apiUrl = 'http://localhost:5000/api/homework';

  constructor(private http: HttpClient) { }

  getHomework(): Observable<Ihomework[]> {
    return this.http.get<Ihomework[]>(this.apiUrl);
  }

  //addHomework
  addHomework(homework: Ihomework): Observable<Ihomework> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<Ihomework>(this.apiUrl, homework);
  }

  updateHomework(id: number, homework: Ihomework): Observable<Ihomework> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.put<Ihomework>(`${this.apiUrl}/${id}`, homework, { headers });
  }
  

  deleteHomework(idhomework: number): Observable<any>{
    return this.http.delete(`${this.apiUrl}/${idhomework}`);
  }

  getById(id: number): Observable<IhomeworkResponse> {
    return this.http.get<IhomeworkResponse>(`${this.apiUrl}/${id}`);
  }
  
}
