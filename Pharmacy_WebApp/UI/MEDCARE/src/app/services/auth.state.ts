import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(this.loadUser());
  user$ = this.userSubject.asObservable();

  private loadUser(): User | null {
    const data = localStorage.getItem('medcare_user');
    return data ? JSON.parse(data) : null;
  }

  get currentUser(): User | null {
    return this.userSubject.value;
  }

  get isAdmin(): boolean {
    return this.currentUser?.role === 'Admin';
  }

  get isLoggedIn(): boolean {
    return !!this.currentUser;
  }

  setCurrentUser(user: User): void {
    localStorage.setItem('medcare_user', JSON.stringify(user));
    this.userSubject.next(user);
  }

  logout(): void {
    localStorage.removeItem('medcare_user');
    this.userSubject.next(null);
  }
}
