export type AuthUser = {
  id: string;
  email: string;
  rol: "jefe" | "empleada" | "chofer" | "admin";
};

export type LoginResponse = {
  access_token: string;
  user: AuthUser;
};

export type ApiUser = AuthUser & {
  activo?: boolean;
  telegramChatId?: string | null;
  createdAt?: string;
  lastLoginAt?: string | null;
};

export type EmployeePhoto = {
  id: string;
  empleadaId: string;
  url: string;
  orden: number;
  createdAt?: string;
};

export type Employee = {
  id: string;
  usuarioId: string;
  nombreReal: string;
  nombreArtistico: string;
  slugCatalogo: string;
  fotoPerfilUrl: string | null;
  descripcion: string | null;
  precioBaseHora: string;
  disponible: boolean;
  catalogoActivo: boolean;
  ubicacionLat: string | null;
  ubicacionLng: string | null;
  ultimaUbicacionAt?: string | null;
  createdAt?: string;
  empleadaFotos?: EmployeePhoto[];
  usuario?: ApiUser;
};

export type Driver = {
  id: string;
  usuarioId: string;
  nombre: string;
  telefono: string;
  disponible: boolean;
  ubicacionLat: string | null;
  ubicacionLng: string | null;
  ultimaUbicacionAt?: string | null;
  createdAt?: string;
  usuario?: ApiUser;
};
