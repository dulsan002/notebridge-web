import { Injectable, signal } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = signal<any>(null);
  
  constructor(private apollo: Apollo) {}

  login(email: string, password: string): Observable<any> {
    // TODO: Implement GraphQL mutation
    return new Observable();
  }

  register(userData: any): Observable<any> {
    // TODO: Implement GraphQL mutation
    return new Observable();
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.currentUser();
  }

  getCurrentUser() {
    return this.currentUser.asReadonly();
  }
}
