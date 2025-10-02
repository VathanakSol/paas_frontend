export interface User {
  id: string;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  is_active: boolean;
  created_at: string;
}

export interface UserCreate {
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  password: string;
}

export interface UserResponse<T = User> {
  message: string;
  data: T;
}