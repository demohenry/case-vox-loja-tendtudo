export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  birthDate: string;
  username?: string;
  image?: string;
  address?: Address
}

export interface Address {
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
