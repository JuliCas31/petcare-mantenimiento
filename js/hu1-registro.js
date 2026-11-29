/*
 * HU1 - Registro e inicio de sesión
 * Como dueño de mascota, quiero registrarme e iniciar sesión,
 * para guardar mis datos y acceder rápido a los servicios.
 *
 * Nota: es un prototipo académico. Los usuarios se guardan en el
 * navegador (localStorage) y la contraseña se guarda resumida (hash),
 * nunca en texto plano. En producción esto iría en un servidor con Bcrypt.
 */
(function () {
  const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function resumen(texto) {
    // Hash simple (FNV-1a) para no guardar la contraseña en texto plano en el prototipo
    let h = 0x811c9dc5;
    for (let i = 0; i < texto.length; i++) {
      h ^= texto.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16);
  }

  function usuarios() {
    return PetCare.leer("petcare_usuarios") || [];
  }

  // ---------- Inicio de sesión ----------
  PetCare.registrarVista("login", function (app) {
    app.innerHTML = `
      <div class="tarjeta formulario">
        <h1>Iniciar sesión</h1>
        <p class="sub">Encuentra veterinarias, peluquerías, paseadores y guarderías cerca de ti.</p>
        <div id="mensaje"></div>
        <form id="formLogin" novalidate>
          <div class="campo"><label for="correo">Correo electrónico</label>
            <input id="correo" type="email" autocomplete="email"></div>
          <div class="campo"><label for="clave">Contraseña</label>
            <input id="clave" type="password" autocomplete="current-password"></div>
          <button class="boton" type="submit" style="width:100%">Ingresar</button>
        </form>
        <p style="margin-top:14px">¿No tienes cuenta? <a href="#registro">Regístrate</a></p>
        <p style="margin-top:8px"><button class="enlace" id="invitado">Explorar sin registrarme</button></p>
      </div>`;

    const mensaje = app.querySelector("#mensaje");
    app.querySelector("#formLogin").addEventListener("submit", e => {
      e.preventDefault();
      const correo = app.querySelector("#correo").value.trim().toLowerCase();
      const clave = app.querySelector("#clave").value;
      if (!correo || !clave) {
        mensaje.innerHTML = `<p class="error">Escribe tu correo y tu contraseña.</p>`;
        return;
      }
      const usuario = usuarios().find(u => u.correo === correo && u.clave === resumen(clave));
      if (!usuario) {
        mensaje.innerHTML = `<p class="error">Correo o contraseña incorrectos.</p>`;
        return;
      }
      PetCare.estado.usuario = { nombre: usuario.nombre, correo: usuario.correo };
      PetCare.guardar("petcare_sesion", PetCare.estado.usuario);
      location.hash = "#inicio";
    });

    app.querySelector("#invitado").addEventListener("click", () => {
      PetCare.estado.invitado = true;
      location.hash = "#inicio";
    });
  });

  // ---------- Registro ----------
  PetCare.registrarVista("registro", function (app) {
    app.innerHTML = `
      <div class="tarjeta formulario">
        <h1>Crear cuenta</h1>
        <p class="sub">Solo te tomará un minuto.</p>
        <div id="mensaje"></div>
        <form id="formRegistro" novalidate>
          <div class="campo"><label for="nombre">Nombre</label><input id="nombre" type="text"></div>
          <div class="campo"><label for="correo">Correo electrónico</label><input id="correo" type="email"></div>
          <div class="campo"><label for="clave">Contraseña (mínimo 8 caracteres)</label><input id="clave" type="password"></div>
          <div class="campo"><label for="clave2">Confirmar contraseña</label><input id="clave2" type="password"></div>
          <label class="check"><input id="terminos" type="checkbox"> Acepto los términos y la política de datos</label>
          <button class="boton" type="submit" style="width:100%">Registrarme</button>
        </form>
        <p style="margin-top:14px">¿Ya tienes cuenta? <a href="#login">Inicia sesión</a></p>
      </div>`;

    const mensaje = app.querySelector("#mensaje");
    app.querySelector("#formRegistro").addEventListener("submit", e => {
      e.preventDefault();
      const nombre = app.querySelector("#nombre").value.trim();
      const correo = app.querySelector("#correo").value.trim().toLowerCase();
      const clave = app.querySelector("#clave").value;
      const clave2 = app.querySelector("#clave2").value;
      const terminos = app.querySelector("#terminos").checked;

      let error = "";
      if (!nombre) error = "Escribe tu nombre.";
      else if (!CORREO_VALIDO.test(correo)) error = "El correo no es válido.";
      else if (clave.length < 8) error = "La contraseña debe tener al menos 8 caracteres.";
      else if (clave !== clave2) error = "Las contraseñas no coinciden.";
      else if (!terminos) error = "Debes aceptar los términos para continuar.";
      else if (usuarios().some(u => u.correo === correo)) error = "Ya existe una cuenta con ese correo.";

      if (error) {
        mensaje.innerHTML = `<p class="error">${error}</p>`;
        return;
      }
      const lista = usuarios();
      lista.push({ nombre, correo, clave: resumen(clave) });
      PetCare.guardar("petcare_usuarios", lista);
      PetCare.estado.usuario = { nombre, correo };
      PetCare.guardar("petcare_sesion", PetCare.estado.usuario);
      location.hash = "#inicio";
    });
  });

  // ---------- Mi cuenta ----------
  PetCare.registrarVista("cuenta", function (app) {
    const u = PetCare.estado.usuario;
    if (!u) { location.hash = "#login"; return; }
    const contactados = PetCare.leer("petcare_contactados") || [];
    const filas = contactados.length
      ? contactados.slice().reverse().map(c => `
          <tr><td><a href="#perfil/${c.id}">${PetCare.escapar(c.nombre)}</a></td>
          <td>${new Date(c.fecha).toLocaleString("es-CO")}</td></tr>`).join("")
      : `<tr><td colspan="2" class="meta">Aún no has contactado a ningún proveedor.</td></tr>`;

    app.innerHTML = `
      <div class="tarjeta">
        <h1>Mi cuenta</h1>
        <p class="sub">${PetCare.escapar(u.nombre)} · ${PetCare.escapar(u.correo)}</p>
        <h2>Proveedores que he contactado</h2>
        <table class="tabla"><tr><th>Proveedor</th><th>Fecha</th></tr>${filas}</table>
        <p style="margin-top:20px"><button class="boton peligro" id="salir">Cerrar sesión</button></p>
      </div>`;

    app.querySelector("#salir").addEventListener("click", () => {
      PetCare.estado.usuario = null;
      PetCare.estado.invitado = false;
      localStorage.removeItem("petcare_sesion");
      location.hash = "#login";
    });
  });
})();
