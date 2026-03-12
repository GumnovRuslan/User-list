export interface User {
  id: number
  firstName: string;
  lastName: string;
  email: string;
  image: string;
  role: string;
  phone: string;
  company: {
    address: {
      city: string;
      country: string;
    }
    name: string
  },
  address: {
    address: string;
    city: string
  }
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}