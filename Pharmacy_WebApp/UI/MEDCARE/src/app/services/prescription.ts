// prescription.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prescription } from '../models/prescription';
import { environment } from '../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class PrescriptionService {

  private apiUrl = `${environment.apiUrl}/prescriptions`;

  constructor(private http: HttpClient) {}

  // 📤 Upload file
  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.apiUrl}/upload`, formData);
  }

  // ➕ Create prescription record
  create(prescription: Prescription): Observable<Prescription> {
    return this.http.post<Prescription>(this.apiUrl, prescription);
  }

  // 📋 Get all
  getAll(): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(this.apiUrl);
  }

  // 🔍 Get by ID
  getById(id: number): Observable<Prescription> {
    return this.http.get<Prescription>(`${this.apiUrl}/${id}`);
  }

  // 👤 Get by User
  getByUser(userId: number): Observable<Prescription[]> {
    return this.http.get<Prescription[]>(`${this.apiUrl}/user/${userId}`);
  }

  // ✏️ Update
  update(id: number, prescription: Prescription): Observable<Prescription> {
    return this.http.put<Prescription>(`${this.apiUrl}/${id}`, prescription);
  }

  // ✅ Verify (admin)
  verify(id: number, status: string, verifiedBy: number): Observable<Prescription> {
    return this.http.patch<Prescription>(
      `${this.apiUrl}/${id}/verify?status=${status}&verifiedBy=${verifiedBy}`,
      {}
    );
  }

  // ❌ Delete
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}