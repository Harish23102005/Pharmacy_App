import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Medicine } from '../models/medicine';

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject = new BehaviorSubject<CartItem[]>(this.loadCart());
  cart$ = this.cartSubject.asObservable();

  private loadCart(): CartItem[] {
    const data = localStorage.getItem('medcare_cart');
    return data ? JSON.parse(data) : [];
  }

  private save(items: CartItem[]): void {
    localStorage.setItem('medcare_cart', JSON.stringify(items));
    this.cartSubject.next(items);
  }

  get items(): CartItem[] {
    return this.cartSubject.value;
  }

  get totalItems(): number {
    return this.items.reduce((sum, i) => sum + i.quantity, 0);
  }

  get totalAmount(): number {
    return this.items.reduce((sum, i) => sum + i.medicine.price * i.quantity, 0);
  }

  addToCart(medicine: Medicine, quantity: number = 1): void {
    const items = [...this.items];
    const existing = items.find(i => i.medicine.medicineId === medicine.medicineId);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, medicine.stockQuantity);
    } else {
      items.push({ medicine, quantity: Math.min(quantity, medicine.stockQuantity) });
    }
    this.save(items);
  }

  updateQuantity(medicineId: number, quantity: number): void {
    const items = this.items.map(i =>
      i.medicine.medicineId === medicineId ? { ...i, quantity: Math.max(1, quantity) } : i
    );
    this.save(items);
  }

  removeFromCart(medicineId: number): void {
    const items = this.items.filter(i => i.medicine.medicineId !== medicineId);
    this.save(items);
  }

  clearCart(): void {
    this.save([]);
  }
}
