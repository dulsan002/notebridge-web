export interface User {
  id: string;
  email: string;
  name: string;
  role: 'STUDENT' | 'ADMIN';
  createdAt: Date;
}

export interface AuthResponse {
  token: string;
  user: User;
}
