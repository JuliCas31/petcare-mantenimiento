/*
 * HU4 - Perfil del proveedor
 * Como dueño de mascota, quiero ver el perfil completo de un proveedor
 * (servicios, precios, horario, ubicación y reseñas), para decidir con confianza.
 */
(function () {
  const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

  PetCare.registrarVista("perfil", function (app, id) {
    const p = PROVEEDORES.find(x => x.id === Number(id));
    if (!p) {
      app.innerHTML = `<div class="tarjeta vacio">No encontramos ese proveedor. <a href="#buscar">Volver a la búsqueda</a></div>`;
      return;
    }
    const abierto = PetCare.estaAbierto(p);
    const hoy = new Date().getDay();
    const servicios = p.servicios.map(([n, v]) => `<tr><td>${n}</td><td>${PetCare.pesos(v)}</td></tr>`).join("");
    const horario = [1, 2, 3, 4, 5, 6, 0].map(d =>
      `<tr${d === hoy ? ' style="font-weight:700"' : ""}><td>${DIAS[d]}</td><td>${PetCare.textoHorario(p.horario[d])}</td></tr>`).join("");
    const comentarios = p.comentarios.map(c => `<div class="resena">“${PetCare.escapar(c)}”</div>`).join("");

    app.innerHTML = `
      <p style="margin-bottom:14px"><a href="#buscar">← Volver a resultados</a></p>
      <div class="tarjeta">
        <div class="perfil-cabecera">
          <div>
            <h1>${PetCare.escapar(p.nombre)}</h1>
            <div class="meta">${PetCare.nombreCategoria(p.categoria)} · ${p.barrio} · ${p.direccion}</div>
            <div class="etiquetas">
              <span class="etiqueta ${abierto ? "abierto" : "cerrado"}">${abierto ? "Abierto ahora" : "Cerrado"}</span>
              ${p.urgencias24h ? `<span class="etiqueta urgencias">Urgencias 24 h</span>` : ""}
              <span class="etiqueta"><span class="estrellas">★ ${p.calificacion.toFixed(1)}</span> · ${p.resenas} reseñas</span>
            </div>
          </div>
          <div id="zonaContacto"></div>
        </div>
        <p style="margin-top:16px">${PetCare.escapar(p.descripcion)}</p>

        <h2>Servicios y precios</h2>
        <table class="tabla"><tr><th>Servicio</th><th>Precio</th></tr>${servicios}</table>

        <h2>Horario</h2>
        <table class="tabla">${horario}</table>

        <h2>Lo que dicen los clientes</h2>
        ${comentarios}
      </div>`;

    // Si existe el módulo de contacto (HU5), agrega el botón de WhatsApp
    if (PetCare.pintarContacto) PetCare.pintarContacto(app.querySelector("#zonaContacto"), p);
  });
})();
