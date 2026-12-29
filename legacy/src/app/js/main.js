(function () {
  var catalog = window.COREPACK_CATALOG;
  if (!catalog) {
    return;
  }

  var roleGrid = document.getElementById("role-grid");
  var screenGrid = document.getElementById("screen-grid");
  var search = document.getElementById("screen-search");
  var roleFilter = document.getElementById("role-filter");
  var count = document.getElementById("screen-count");

  catalog.roles.forEach(function (role) {
    var screens = catalog.screens.filter(function (screen) {
      return screen.role === role.id && screen.kind === "page";
    });
    var article = document.createElement("article");
    article.className = "card";
    article.innerHTML =
      "<div class=\"card-body\">" +
      "<h3>" + role.label + "</h3>" +
      "<p>" + role.summary + "</p>" +
      "<p class=\"meta\">" + screens.length + " pantallas</p>" +
      "<a class=\"btn btn-secondary\" href=\"" + role.home + "\">Entrar al portal</a>" +
      "</div>";
    roleGrid.appendChild(article);

    var option = document.createElement("option");
    option.value = role.id;
    option.textContent = role.label;
    roleFilter.appendChild(option);
  });

  function render() {
    var q = (search.value || "").toLowerCase();
    var role = roleFilter.value;
    var screens = catalog.screens.filter(function (screen) {
      var haystack = (screen.title + " " + screen.roleLabel + " " + screen.file + " " + screen.route).toLowerCase();
      return (!q || haystack.indexOf(q) !== -1) && (!role || screen.role === role);
    });
    count.textContent = screens.length + " pantallas visibles";
    screenGrid.innerHTML = screens
      .map(function (screen) {
        var thumb = screen.thumb
          ? "<img src=\"" + screen.thumb + "\" alt=\"Vista previa de " + screen.title + "\">"
          : "";
        return (
          "<article class=\"card\">" +
          thumb +
          "<div class=\"card-body\">" +
          "<p class=\"meta\">" + screen.roleLabel + "</p>" +
          "<h3>" + screen.title + "</h3>" +
          "<a class=\"btn btn-primary\" href=\"" + screen.href + "\">Abrir pantalla</a>" +
          "</div></article>"
        );
      })
      .join("");
  }

  search.addEventListener("input", render);
  roleFilter.addEventListener("change", render);
  render();
})();
