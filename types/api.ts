export type UserRole = "VISITANTE" | "ADMIN";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  location: string;
  coverImage?: string;
  startDate: string;
  endDate: string;
  capacity: number;
  remainingVacancies: number;
  tags?: string[];
};

export type RegistrationStatus = "PENDENTE" | "CONFIRMADA" | "CANCELADA";

export type Registration = {
  id: string;
  eventId: string;
  status: RegistrationStatus;
  createdAt: string;
  event?: Event;
};

export type AuthResponse = {
  token: string;
  user: User;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type ApiErrorPayload = {
  message: string;
  errors?: Record<string, string[]>;
};
