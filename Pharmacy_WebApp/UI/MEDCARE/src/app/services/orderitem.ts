import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderItem } from '../models/orderItem';
import { environment } from '../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class OrderItemService {

  private apiUrl = `${environment.apiUrl}/order-items`;

  constructor(private http: HttpClient) {}

  // ➕ Create
  create(item: OrderItem): Observable<OrderItem> {
    return this.http.post<OrderItem>(this.apiUrl, item);
  }

  // 📋 Get all
  getAll(): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(this.apiUrl);
  }

  // 🔍 Get by ID
  getById(id: number): Observable<OrderItem> {
    return this.http.get<OrderItem>(`${this.apiUrl}/${id}`);
  }

  // 📦 Get items by Order ID
  getByOrderId(orderId: number): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(`${this.apiUrl}/order/${orderId}`);
  }

  // ✏️ Update
  update(id: number, item: OrderItem): Observable<OrderItem> {
    return this.http.put<OrderItem>(`${this.apiUrl}/${id}`, item);
  }

  // ❌ Delete
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}