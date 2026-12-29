(function () {
  var catalog = window.COREPACK_CATALOG;
  if (!catalog) {
    return;
  }

  var currentFile = (window.location.pathname.split("/").pop() || "").split("?")[0];
  var current = catalog.screens.filter(function (screen) {
    return screen.file === currentFile;
  })[0];

  var paths = {
    home: "../../../index.html",
    screens: "../",
    login: "../login-corepack/LoginCorepack.html",
    site: "../home-institucional/HomeInstitucional.html"
  };

  var skip = document.createElement("a");
  skip.className = "cp-bridge-skip";
  skip.href = "#cp-bridge-launch";
  skip.textContent = "Saltar al mapa del prototipo";
  document.body.appendChild(skip);

  var launch = document.createElement("button");
  launch.id = "cp-bridge-launch";
  launch.className = "cp-bridge-launch";
  launch.type = "button";
  launch.setAttribute("aria-expanded", "false");
  launch.setAttribute("aria-controls", "cp-bridge-panel");
  launch.textContent = "Mapa";
  document.body.appendChild(launch);

  var panel = document.createElement("aside");
  panel.id = "cp-bridge-panel";
  panel.className = "cp-bridge-panel";
  panel.setAttribute("aria-label", "Mapa del prototipo CorePack");
  panel.innerHTML =
    '<div class="cp-bridge-head"><strong>CorePack</strong><p>Navegacion del prototipo por rol y pantalla.</p></div>' +
    '<div class="cp-bridge-body">' +
    '<div class="cp-bridge-links">' +
    '<a href="' + paths.home + '">Inicio del prototipo</a>' +
    '<a href="' + paths.login + '">Acceso CorePack</a>' +
    '<a href="' + paths.site + '">Sitio institucional</a>' +
    "</div>" +
    '<label for="cp-bridge-search">Buscar pantalla</label>' +
    '<input id="cp-bridge-search" type="search" placeholder="Nombre, rol o archivo">' +
    '<ul class="cp-bridge-list" id="cp-bridge-list"></ul>' +
    "</div>";
  document.body.appendChild(panel);

  var list = panel.querySelector("#cp-bridge-list");
  var search = panel.querySelector("#cp-bridge-search");

  function render(query) {
    var q = (query || "").toLowerCase();
    var role = current ? current.role : "";
    var screens = catalog.screens.filter(function (screen) {
      var haystack = (screen.title + " " + screen.roleLabel + " " + screen.file).toLowerCase();
      var matchesQuery = !q || haystack.indexOf(q) !== -1;
      var matchesRole = q || !role || screen.role === role || screen.role === "acceso";
      return matchesQuery && matchesRole;
    });
    list.innerHTML = screens
      .map(function (screen) {
        var href = paths.screens + screen.route + "/" + screen.file;
        var currentAttr = screen.file === currentFile ? ' aria-current="page"' : "";
        return (
          "<li><a href=\"" +
          href +
          "\"" +
          currentAttr +
          ">" +
          screen.roleLabel +
          " · " +
          screen.title +
          "</a></li>"
        );
      })
      .join("");
  }

  function setOpen(open) {
    panel.classList.toggle("is-open", open);
    launch.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      search.focus();
    }
  }

  launch.addEventListener("click", function () {
    setOpen(!panel.classList.contains("is-open"));
  });

  search.addEventListener("input", function () {
    render(search.value);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setOpen(false);
      launch.focus();
    }
  });

  render("");
})();
