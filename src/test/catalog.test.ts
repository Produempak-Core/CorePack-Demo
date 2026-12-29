import { describe, expect, it } from "vitest";
import { catalog, getScreen, searchScreens, session } from "../data/catalog";

describe("catalogo mock", () => {
  it("incluye las 105 pantallas de Stitch y las rutas de continuidad", () => {
    expect(catalog.screens.length).toBeGreaterThanOrEqual(105);
    expect(getScreen("home-institucional")?.title).toBe("Inicio institucional");
    expect(getScreen("login-corepack")?.role).toBe("acceso");
    expect(getScreen("gerente-dashboard")).toBeDefined();
    expect(getScreen("maquila-inicio")?.title).toBe("Centro de analisis de manufactura");
    expect(getScreen("ipro-panel-planta")).toBeDefined();
    expect(getScreen("ipro-ejecucion-operario")).toBeDefined();
    expect(getScreen("ipro-lineas-estaciones")).toBeDefined();
  });

  it("expone el usuario de demostracion", () => {
    expect(session.demoUser).toContain("@produempak.com");
    expect(session.defaultLanding).toBe("gerente-dashboard");
  });

  it("permite buscar pantallas por titulo o rol", () => {
    const results = searchScreens("inventario");
    expect(results.some((screen) => screen.route.includes("inventario"))).toBe(true);
  });
});
