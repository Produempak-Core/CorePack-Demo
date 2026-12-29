import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

HTMLCanvasElement.prototype.getContext = () => null;

vi.stubGlobal(
  "fetch",
  vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith(".css")) {
      return new Response("", { status: 200 });
    }
    return new Response("<main><h1>Pantalla mock</h1></main>", { status: 200 });
  }),
);
