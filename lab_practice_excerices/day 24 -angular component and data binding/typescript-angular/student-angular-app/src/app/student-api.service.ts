import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface ApiStudent {
  studentId?: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Injectable({ providedIn: 'root' })
export class StudentApiService {
  private http = inject(HttpClient);
  private url = '/api/students';

  getAll() { return this.http.get<ApiStudent[]>(this.url); }
  getById(id: string) { return this.http.get<ApiStudent>(`${this.url}/${id}`); }
  add(student: ApiStudent) { return this.http.post<ApiStudent>(this.url, student); }
  update(student: ApiStudent) { return this.http.put<ApiStudent>(`${this.url}/${student.studentId}`, student); }
  remove(id: number) { return this.http.delete<void>(`${this.url}/${id}`); }
}
