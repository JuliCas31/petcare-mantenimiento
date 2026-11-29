/*
 * PetCare - Núcleo de la aplicación
 * Contiene el enrutador por hash (#inicio, #buscar, ...), el estado global
 * y utilidades comunes. Cada historia de usuario (hu*.js) registra sus
 * propias vistas con PetCare.registrarVista().
 */
const PetCare = {
  vistas: {},
  estado: {
    usuario: null,          // usuario con sesión iniciada
    invitado: false,        // explorar sin registrarse
    categoria: null,        // categoría seleccionada en el directorio
    filtros: { texto: "", abiertoAhora: false, urgencias: false, calificacionMin: 0, orden: "calificacion" }
  },

  registrarVista(nombre, funcion) {
    this.vistas[nombre] = funcion;
  },

  iniciar() {
    this.estado.usuario = this.leer("petcare_sesion");
    window.addEventListener("hashchange", () => this.render());
    if (!location.hash) location.hash = "#inicio";
    this.render();
  },

  render() {
    const [ruta, parametro] = location.hash.replace("#", "").split("/");
    const vista = this.vistas[ruta] || this.vistas["inicio"] || this.vistaBase;
    const app = document.getElementById("app");
    app.innerHTML = "";
    vista.call(this, app, parametro);
    window.scrollTo(0, 0);
  },

  // Vista que se muestra si todavía no hay funcionalidades implementadas
  vistaBase(app) {
    app.innerHTML = `
      <div class="tarjeta vacio">
        <h1>🐾 Bienvenido a PetCare</h1>
        <p>Directorio de servicios para mascotas. Las funcionalidades se agregan con cada historia de usuario.</p>
      </div>`;
  },

  // ---------- Utilidades ----------
  leer(clave) {
    try { return JSON.parse(localStorage.getItem(clave)); } catch (e) { return null; }
  },
  guardar(clave, valor) {
    try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { /* sin almacenamiento */ }
  },
  escapar(texto) {
    const div = document.createElement("div");
    div.textContent = texto;
    return div.innerHTML;
  },
  pesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
  },
  nombreCategoria(id) {
    const c = CATEGORIAS.find(c => c.id === id);
    return c ? c.icono + " " + c.nombre : id;
  },
  // Indica si un proveedor está abierto en la fecha indicada (por defecto, ahora)
  estaAbierto(proveedor, fecha = new Date()) {
    const franja = proveedor.horario[fecha.getDay()];
    if (!franja) return false;
    const hora = fecha.getHours() + fecha.getMinutes() / 60;
    return hora >= franja[0] && hora < franja[1];
  },
  textoHorario(franja) {
    if (!franja) return "Cerrado";
    if (franja[0] === 0 && franja[1] === 24) return "24 horas";
    return `${franja[0]}:00 – ${franja[1]}:00`;
  }
};
