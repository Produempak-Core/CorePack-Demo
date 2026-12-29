import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import HomePage from "../pages/HomePage";

describe("mapa principal", () => {
  it("muestra el acceso y el buscador", () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "CorePack" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Entrar a CorePack" })).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Inventario, nomina, visitantes...")).toBeInTheDocument();
  });
});
