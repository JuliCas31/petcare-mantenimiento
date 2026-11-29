/*
 * HU3 - Búsqueda y filtros de proveedores
 * Como dueño de mascota, quiero buscar por nombre y filtrar por "abierto ahora",
 * urgencias 24 h y calificación, para elegir rápido sin llamar a varios lugares.
 */
(function () {
  PetCare.pintarFiltros = function (zona, alCambiar) {
    const f = PetCare.estado.filtros;
    zona.innerHTML = `
      <div class="filtros">
        <input type="search" id="fTexto" placeholder="Buscar por nombre o barrio" value="${PetCare.escapar(f.texto)}">
        <button class="chip ${f.abiertoAhora ? "activo" : ""}" id="fAbierto">🟢 Abierto ahora</button>
        <button class="chip ${f.urgencias ? "activo" : ""}" id="fUrgencias">🚨 Urgencias 24 h</button>
        <select id="fCalificacion" aria-label="Calificación mínima">
          <option value="0">Cualquier calificación</option>
          <option value="4">★ 4.0 o más</option>
          <option value="4.5">★ 4.5 o más</option>
        </select>
        <select id="fOrden" aria-label="Ordenar">
          <option value="calificacion">Mejor calificados</option>
          <option value="resenas">Más reseñas</option>
          <option value="nombre">Nombre (A-Z)</option>
        </select>
        <button class="enlace" id="fLimpiar">Limpiar filtros</button>
      </div>`;

    zona.querySelector("#fCalificacion").value = String(f.calificacionMin);
    zona.querySelector("#fOrden").value = f.orden;

    zona.querySelector("#fTexto").addEventListener("input", ev => { f.texto = ev.target.value; alCambiar(); });
    zona.querySelector("#fAbierto").addEventListener("click", ev => {
      f.abiertoAhora = !f.abiertoAhora; ev.target.classList.toggle("activo"); alCambiar();
    });
    zona.querySelector("#fUrgencias").addEventListener("click", ev => {
      f.urgencias = !f.urgencias; ev.target.classList.toggle("activo"); alCambiar();
    });
    zona.querySelector("#fCalificacion").addEventListener("change", ev => { f.calificacionMin = Number(ev.target.value); alCambiar(); });
    zona.querySelector("#fOrden").addEventListener("change", ev => { f.orden = ev.target.value; alCambiar(); });
    zona.querySelector("#fLimpiar").addEventListener("click", () => {
      Object.assign(f, { texto: "", abiertoAhora: false, urgencias: false, calificacionMin: 0, orden: "calificacion" });
      PetCare.render();
    });
  };

  PetCare.aplicarFiltros = function (lista) {
    const f = PetCare.estado.filtros;
    const texto = f.texto.trim().toLowerCase();
    const resultado = lista.filter(p =>
      (!texto || p.nombre.toLowerCase().includes(texto) || p.barrio.toLowerCase().includes(texto)) &&
      (!f.abiertoAhora || PetCare.estaAbierto(p)) &&
      (!f.urgencias || p.urgencias24h) &&
      p.calificacion >= f.calificacionMin
    );
    const ordenes = {
      calificacion: (a, b) => b.calificacion - a.calificacion,
      resenas: (a, b) => b.resenas - a.resenas,
      nombre: (a, b) => a.nombre.localeCompare(b.nombre, "es")
    };
    return resultado.sort(ordenes[f.orden]);
  };
})();
