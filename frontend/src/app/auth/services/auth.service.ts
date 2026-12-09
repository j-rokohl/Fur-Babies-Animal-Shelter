import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';


export interface AuthUser {
  id?: string;
  name?: string;
  email?: string;
  role: 'admin' | 'user' | string;
}

interface LoginResponse {
  success?: boolean;
  accessToken: string;
  user: AuthUser;
}

const TOKEN_KEY = 'fur_babies_token';
const USER_KEY = 'fur_babies_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  // IMPORTANT: Change this string to run locally:
  private authApiUrl  = 'https://fur-babies-animal-shelter.onrender.com/api/auth';
  // private authApiUrl = 'http://localhost:3000/api/auth';

  private tokenSignal = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private userSignal = signal<AuthUser | null>(this.readStoredUser());

  currentUser = this.userSignal.asReadonly();
  isLoggedIn = computed(() => Boolean(this.tokenSignal() && this.userSignal()));
  isAdmin = computed(() => this.isLoggedIn() && this.userSignal()?.role === 'admin');
  loggedOutMessage = signal('');

  private readStoredUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }

  login(email: string, password: string) {
    return this.http
      .post<LoginResponse>(`${this.authApiUrl}/login`, { email, password })
      .pipe(
        tap((res) => {
          if (!res?.accessToken || !res?.user) {
            return;
          }
          this.loggedOutMessage.set('');
          this.tokenSignal.set(res.accessToken);
          this.userSignal.set(res.user);
          localStorage.setItem(TOKEN_KEY, res.accessToken);
          localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        })
      );
  }

  logout(): void {
    this.tokenSignal.set(null);
    this.userSignal.set(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.loggedOutMessage.set('You have logged out.');
    this.router.navigate(['/login']);
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.tokenSignal();
    return token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : new HttpHeaders();
  }
}