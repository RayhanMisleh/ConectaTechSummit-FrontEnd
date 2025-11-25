import { ApiErrorPayload, AuthResponse, Event, LoginPayload, RegisterPayload, Registration } from "@/types/api";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3333";

class ApiError extends Error {
  status: number;
  payload?: ApiErrorPayload | null;

  constructor(message: string, status: number, payload?: ApiErrorPayload | null) {
    super(message);
    this.status = status;
    this.payload = payload;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string | null;
};

async function request<T>(path: string, options: RequestOptions = {}) {
  const { method = "GET", body, token } = options;
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });

  let payload: unknown = null;

  try {
    payload = await response.json();
  } catch (error) {
    payload = null;
  }

  if (!response.ok) {
    const data = (payload as ApiErrorPayload | null) ?? null;
    throw new ApiError(data?.message ?? "Ocorreu um erro inesperado", response.status, data);
  }

  return payload as T;
}

export const api = {
  register: (payload: RegisterPayload) =>
    request<AuthResponse>("/utilizadores/registo", { method: "POST", body: payload }),
  login: (payload: LoginPayload) =>
    request<AuthResponse>("/utilizadores/login", { method: "POST", body: payload }),
  getEvents: () => request<Event[]>("/eventos"),
  enrollInEvent: (eventId: string, token: string | null) =>
    request(`/eventos/${eventId}/inscrever`, { method: "POST", token }),
  getRegistrations: (token: string | null) =>
    request<Registration[]>("/utilizador/inscricoes", { token }),
  cancelRegistration: (registrationId: string, token: string | null) =>
    request(`/inscricoes/${registrationId}`, { method: "DELETE", token }),
};

export { ApiError, API_BASE_URL };
