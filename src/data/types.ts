export type RoleId =
  | "publico"
  | "acceso"
  | "direccion"
  | "gerencia"
  | "manufactura"
  | "nomina"
  | "contratacion"
  | "novedades"
  | "recepcion"
  | "sst"
  | "visitantes";

export interface RoleInfo {
  id: RoleId;
  label: string;
  home: string;
}

export interface ScreenInfo {
  source: string;
  route: string;
  file: string;
  role: RoleId;
  roleLabel: string;
  title: string;
  kind: string;
  bodyClass: string;
  htmlPath: string;
  cssPath: string;
  thumb: string | null;
}

export interface Catalog {
  product: string;
  company: string;
  version: string;
  roles: RoleInfo[];
  screens: ScreenInfo[];
}

export interface SessionMock {
  demoUser: string;
  defaultLanding: string;
  recoverFlow: string[];
}
