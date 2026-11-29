/*
 * HU2 - Directorio de servicios por categorías
 * Como dueño de mascota, quiero ver los servicios organizados por categorías
 * (veterinaria, peluquería, paseo y guardería), para encontrar rápido lo que necesito.
 */
(function () {
  // ---------- Panel principal ----------
  PetCare.registrarVista("inicio", function (app) {
    const e = PetCare.estado;
    // Si existe el módulo de acceso (HU1), se pide sesión o modo invitado
    if (PetCare.vistas.login && !e.usuario && !e.invitado) {
      location.hash = "#login";
      return;
    }
    const saludo = e.usuario ? `Hola, ${PetCare.escapar(e.usuario.nombre.split(" ")[0])} 👋` : "Hola 👋";
    const tarjetas = CATEGORIAS.map(c => {
      const total = PROVEEDORES.filter(p => p.categoria === c.id).length;
      return `<button class="categoria" data-cat="${c.id}">
                <span class="icono">${c.icono}</span>${c.nombre}
                <div class="meta">${total} proveedores</div>
              </button>`;
    }).join("");

    app.innerHTML = `
      <h1>${saludo}</h1>
      <p class="sub">¿Qué necesita tu mascota hoy?</p>
      <div class="categorias">${tarjetas}</div>
      <p style="margin-top:22px"><a class="boton secundario" href="#buscar">Ver todos los proveedores</a></p>`;

    app.querySelectorAll(".categoria").forEach(b => b.addEventListener("click", () => {
      PetCare.estado.categoria = b.dataset.cat;
      location.hash = "#buscar";
    }));
  });

  // ---------- Resultados ----------
  PetCare.registrarVista("buscar", function (app) {
    const e = PetCare.estado;
    if (PetCare.vistas.login && !e.usuario && !e.invitado) {
      location.hash = "#login";
      return;
    }
    const chipsCategorias = [`<button class="chip ${!e.categoria ? "activo" : ""}" data-cat="">Todas</button>`]
      .concat(CATEGORIAS.map(c =>
        `<button class="chip ${e.categoria === c.id ? "activo" : ""}" data-cat="${c.id}">${c.icono} ${c.nombre}</button>`))
      .join("");

    app.innerHTML = `
      <h1>${e.categoria ? PetCare.nombreCategoria(e.categoria) : "Todos los servicios"}</h1>
      <div class="filtros">${chipsCategorias}</div>
      <div id="zonaFiltros"></div>
      <p class="meta" id="conteo"></p>
      <div class="listado" id="listado"></div>`;

    app.querySelectorAll(".chip[data-cat]").forEach(b => b.addEventListener("click", () => {
      PetCare.estado.categoria = b.dataset.cat || null;
      PetCare.render();
    }));

    // Si existe el módulo de filtros (HU3), pinta sus controles
    if (PetCare.pintarFiltros) PetCare.pintarFiltros(app.querySelector("#zonaFiltros"), pintarListado);
    pintarListado();

    function pintarListado() {
      let lista = PROVEEDORES.filter(p => !e.categoria || p.categoria === e.categoria);
      if (PetCare.aplicarFiltros) lista = PetCare.aplicarFiltros(lista);

      app.querySelector("#conteo").textContent = `${lista.length} resultado(s)`;
      const contenedor = app.querySelector("#listado");
      if (!lista.length) {
        contenedor.innerHTML = `<div class="tarjeta vacio">No hay proveedores con esos criterios. Prueba quitando algún filtro.</div>`;
        return;
      }
      contenedor.innerHTML = lista.map(p => {
        const abierto = PetCare.estaAbierto(p);
        const accion = PetCare.vistas.perfil
          ? `<a class="boton" href="#perfil/${p.id}">Ver perfil</a>` : "";
        return `
          <div class="tarjeta proveedor">
            <div>
              <h3>${PetCare.escapar(p.nombre)}</h3>
              <div class="meta">${PetCare.nombreCategoria(p.categoria)} · ${p.barrio} ·
                <span class="estrellas">★ ${p.calificacion.toFixed(1)}</span> (${p.resenas} reseñas)</div>
              <div class="etiquetas">
                <span class="etiqueta ${abierto ? "abierto" : "cerrado"}">${abierto ? "Abierto ahora" : "Cerrado"}</span>
                ${p.urgencias24h ? `<span class="etiqueta urgencias">Urgencias 24 h</span>` : ""}
              </div>
            </div>
            ${accion}
          </div>`;
      }).join("");
    }
  });
})();
