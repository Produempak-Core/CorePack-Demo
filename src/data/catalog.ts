import catalogJson from "./mock/catalog.json";
import sessionJson from "./mock/session.json";
import type { Catalog, ScreenInfo, SessionMock } from "./types";

export const catalog = catalogJson as Catalog;
export const session = sessionJson as SessionMock;

export function getScreen(route: string): ScreenInfo | undefined {
  return catalog.screens.find((screen) => screen.route === route);
}

export function screensByRole(role: string): ScreenInfo[] {
  return catalog.screens.filter((screen) => screen.role === role);
}

export function searchScreens(query: string): ScreenInfo[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return catalog.screens;
  return catalog.screens.filter((screen) => {
    return (
      screen.title.toLowerCase().includes(needle) ||
      screen.route.toLowerCase().includes(needle) ||
      screen.roleLabel.toLowerCase().includes(needle)
    );
  });
}
