import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspace = path.resolve(root, "..");
function resolveStitchRoot() {
  const parent = path.join(workspace, "stitch_corepack_produempak_digital_ecosystem");
  const nested = path.join(parent, "stitch_corepack_produempak_digital_ecosystem");
  if (fs.existsSync(path.join(nested, "manufactura_inicio_corepack", "code.html"))) {
    return nested;
  }
  return parent;
}

const stitchRoot = resolveStitchRoot();
const legacyScreens = path.join(root, "legacy", "src", "screens");
const mapPath = path.join(root, "legacy", "scripts", "screen-map.csv");
const mockDir = path.join(root, "src", "data", "mock");
const publicScreens = path.join(root, "public", "screens");
const publicMedia = path.join(root, "public", "media");
const publicThumbs = path.join(root, "public", "thumbs");

const ROLE_LABELS = {
  publico: "Sitio publico",
  acceso: "Acceso",
  direccion: "Direccion",
  gerencia: "Gerencia",
  manufactura: "Manufactura",
  nomina: "Nomina",
  contratacion: "Contratacion",
  novedades: "Novedades",
  recepcion: "Recepcion",
  sst: "SST",
  visitantes: "Visitantes",
};

const ROLE_HOMES = {
  publico: "home-institucional",
  acceso: "login-corepack",
  direccion: "dashboard-gerencial",
  gerencia: "gerente-dashboard",
  manufactura: "maquila-inicio",
  nomina: "nomina-dashboard",
  contratacion: "contratacion-inicio",
  novedades: "novedades-inicio",
  recepcion: "recepcion-inicio",
  sst: "sst-dashboard",
  visitantes: "visitantes-ingreso-tablet",
};

const USER_MEDIA = {
  "logo-mark.png": "screen-dac8cd30-b32e-4b4c-a201-15fdc86f5243.png",
  "logo-certificaciones.png": "screen__15_-b8c5b0a1-2e75-44e2-af48-c074f1c2a582.png",
  "equipo.png": "screen__1_-b73b075d-ff09-4da1-a8dd-a17a58311a08.png",
  "codificacion-operaria.png": "screen__3_-a2cb2795-4b4e-40d9-a72f-f0a35748d191.png",
  "selladora-banda.png": "screen__5_-d1042669-5973-4bc1-b5dc-07551d931f9d.png",
  "empaque-operarios.png": "screen__7_-bf2a04d9-bd19-4b1b-8d39-e4c0537f8ff2.png",
  "dispensador-cinta.png": "screen__9_-d28dae86-0c83-429a-8b16-ef0567dc8859.png",
  "feria.png": "screen__11_-4956d5ea-b9fb-4e2e-bc0c-167e0450b1be.png",
  "codificador-portatil.png": "screen__13_-03cfac4b-d8ff-4089-a8d7-e5ad19efcba5.png",
};

const FALLBACK_IMAGES = {
  "home-institucional": {
    "image_1.png": "empaque-operarios.png",
    "image_2.png": "codificacion-operaria.png",
    "image_3.png": "codificador-portatil.png",
    "image_4.png": "logo-certificaciones.png",
  },
  "nosotros-produempak": { "image_1.png": "codificacion-operaria.png" },
  "blog-produempak": {
    "image_1.png": "empaque-operarios.png",
    "image_2.png": "selladora-banda.png",
    "image_3.png": "dispensador-cinta.png",
    "image_4.png": "codificador-portatil.png",
    "image_5.png": "feria.png",
    "image_6.png": "codificacion-operaria.png",
  },
  "manufactura-empaque": { "image_1.png": "empaque-operarios.png" },
  "equipos-codificacion": { "image_1.png": "codificador-portatil.png" },
  "contratacion-comunicaciones": { "image_1.png": "equipo.png" },
};

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function parseCsv(text) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter(Boolean);
  const header = lines[0].split(",");
  return lines.slice(1).map((line) => {
    const cols = line.split(",");
    const row = {};
    header.forEach((key, index) => {
      row[key] = cols[index] ?? "";
    });
    return row;
  });
}

function extractStyles(html) {
  const styles = [];
  const re = /<style\b[^>]*>([\s\S]*?)<\/style>/gi;
  let match;
  while ((match = re.exec(html))) {
    styles.push(match[1]);
  }
  return styles.join("\n");
}

function extractBody(html) {
  const open = html.match(/<body\b([^>]*)>/i);
  const attrs = open?.[1] ?? "";
  const classMatch = attrs.match(/class="([^"]*)"/i);
  const start = html.search(/<body\b[^>]*>/i);
  const end = html.toLowerCase().lastIndexOf("</body>");
  if (start < 0 || end < 0) {
    throw new Error("No se encontro el cuerpo HTML");
  }
  const innerStart = html.indexOf(">", start) + 1;
  let inner = html.slice(innerStart, end);
  inner = inner.replace(/<link[^>]*prototype-bridge\.css[^>]*>/gi, "");
  inner = inner.replace(/<script[^>]*catalog\.js[^>]*><\/script>/gi, "");
  inner = inner.replace(/<script[^>]*prototype-bridge\.js[^>]*><\/script>/gi, "");
  return { bodyClass: classMatch?.[1] ?? "", html: inner.trim() };
}

function rewriteMarkup(html, fileToRoute, route) {
  let next = html.replace(/\b(href|action)=["']([^"']+)["']/gi, (full, attr, url) => {
    if (
      url.startsWith("http://") ||
      url.startsWith("https://") ||
      url.startsWith("mailto:") ||
      url.startsWith("tel:") ||
      url.startsWith("javascript:") ||
      url.startsWith("#")
    ) {
      return full;
    }
    const clean = url.split("?")[0].split("#")[0];
    const file = clean.split("/").pop();
    if (file && fileToRoute[file]) {
      return `${attr}="#/${fileToRoute[file]}"`;
    }
    if (file === "index.html" || clean.endsWith("/index.html")) {
      return `${attr}="#/"`;
    }
    return full;
  });

  next = next.replace(/\bsrc=["'](?:\.\/)?images\/([^"']+)["']/gi, (_full, file) => {
    return `src="./media/${route}/${file}"`;
  });

  next = next.replace(
    /(?:\.\.\/)+[a-z0-9-]+\/([A-Za-z0-9]+)\.html(\?[^"'`\s]*)?(#[^"'`\s]*)?/g,
    (full, file, query = "", hash = "") => {
      const dest = fileToRoute[`${file}.html`];
      if (!dest) return full;
      return `#/${dest}${query}`;
    },
  );

  return next;
}

function copyIfExists(from, to) {
  if (!fs.existsSync(from)) return false;
  ensureDir(path.dirname(to));
  fs.copyFileSync(from, to);
  return true;
}

function findUserAsset(fileName) {
  const candidates = [
    path.join(workspace, "assets", fileName),
    path.join(
      process.env.USERPROFILE || "",
      ".cursor",
      "projects",
      "c-Users-Software-Downloads-stitch-corepack-produempak-digital-ecosystem",
      "assets",
      fileName,
    ),
  ];
  return candidates.find((candidate) => candidate && fs.existsSync(candidate));
}

function copyUserMedia() {
  ensureDir(path.join(publicMedia, "brand"));
  for (const [dest, source] of Object.entries(USER_MEDIA)) {
    const target = path.join(publicMedia, "brand", dest);
    const found = findUserAsset(source);
    if (found) {
      fs.copyFileSync(found, target);
    }
  }
}

function copyScreenImages(row) {
  const destDir = path.join(publicMedia, row.route);
  ensureDir(destDir);
  const stitchImages = path.join(stitchRoot, row.source_folder, "images");
  if (row.source_folder && fs.existsSync(stitchImages)) {
    for (const file of fs.readdirSync(stitchImages)) {
      copyIfExists(path.join(stitchImages, file), path.join(destDir, file));
    }
  }
  const legacyImages = path.join(legacyScreens, row.route, "images");
  if (fs.existsSync(legacyImages)) {
    for (const file of fs.readdirSync(legacyImages)) {
      copyIfExists(path.join(legacyImages, file), path.join(destDir, file));
    }
  }
  const fallbacks = FALLBACK_IMAGES[row.route] || {};
  for (const [file, brand] of Object.entries(fallbacks)) {
    const dest = path.join(destDir, file);
    if (!fs.existsSync(dest)) {
      copyIfExists(path.join(publicMedia, "brand", brand), dest);
    }
  }
}

function main() {
  ensureDir(mockDir);
  ensureDir(publicScreens);
  ensureDir(publicMedia);
  ensureDir(publicThumbs);
  copyUserMedia();

  const rows = parseCsv(fs.readFileSync(mapPath, "utf8"));
  const extras = [
    {
      source_folder: "",
      route: "contratacion-vinculacion",
      file: "ContratacionVinculacion.html",
      role: "contratacion",
      title: "Vinculacion",
      kind: "stub",
    },
    {
      source_folder: "",
      route: "gerente-registrar-novedad",
      file: "GerenteRegistrarNovedad.html",
      role: "gerencia",
      title: "Registrar novedad de gerencia",
      kind: "stub",
    },
  ];

  const allRows = [...rows];
  for (const extra of extras) {
    if (!allRows.some((row) => row.route === extra.route)) {
      allRows.push(extra);
    }
  }

  const fileToRoute = {};
  for (const row of allRows) {
    fileToRoute[row.file] = row.route;
  }

  const screens = [];
  for (const row of allRows) {
    const htmlPath = path.join(legacyScreens, row.route, row.file);
    if (!fs.existsSync(htmlPath)) {
      throw new Error(`Falta la pantalla ${htmlPath}`);
    }
    const raw = fs.readFileSync(htmlPath, "utf8");
    const { bodyClass, html } = extractBody(raw);
    const rewritten = rewriteMarkup(html, fileToRoute, row.route);
    const styles = extractStyles(raw);
    fs.writeFileSync(path.join(publicScreens, `${row.route}.html`), rewritten, "utf8");
    fs.writeFileSync(path.join(publicScreens, `${row.route}.css`), styles, "utf8");
    copyScreenImages(row);
    copyIfExists(
      path.join(legacyScreens, row.route, "screen.png"),
      path.join(publicThumbs, `${row.route}.png`),
    );

    screens.push({
      source: row.source_folder,
      route: row.route,
      file: row.file,
      role: row.role,
      roleLabel: ROLE_LABELS[row.role] || row.role,
      title: row.title,
      kind: row.kind || "page",
      bodyClass,
      htmlPath: `./screens/${row.route}.html`,
      cssPath: `./screens/${row.route}.css`,
      thumb: fs.existsSync(path.join(publicThumbs, `${row.route}.png`))
        ? `./thumbs/${row.route}.png`
        : null,
    });
  }

  const catalog = {
    product: "CorePack",
    company: "Produempak S.A.S.",
    version: "2.1.0",
    roles: Object.entries(ROLE_LABELS).map(([id, label]) => ({
      id,
      label,
      home: ROLE_HOMES[id],
    })),
    screens,
  };

  const session = {
    demoUser: "c.mendoza@produempak.com",
    defaultLanding: "gerente-dashboard",
    recoverFlow: ["recuperar-contrasena", "restablecer-contrasena", "login-corepack"],
  };

  fs.writeFileSync(path.join(mockDir, "catalog.json"), `${JSON.stringify(catalog, null, 2)}\n`);
  fs.writeFileSync(path.join(mockDir, "session.json"), `${JSON.stringify(session, null, 2)}\n`);
  fs.writeFileSync(
    path.join(mockDir, "screens-index.json"),
    `${JSON.stringify(
      screens.map(({ route, title, role, roleLabel, kind }) => ({
        route,
        title,
        role,
        roleLabel,
        kind,
      })),
      null,
      2,
    )}\n`,
  );

  console.log(`Generadas ${screens.length} pantallas mock`);
}

main();
