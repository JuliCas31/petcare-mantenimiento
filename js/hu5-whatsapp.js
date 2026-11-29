/*
 * HU5 - Contacto por WhatsApp con mensaje predeterminado
 * Como dueño de mascota, quiero contactar al proveedor por WhatsApp con un
 * mensaje ya redactado, para agendar sin tener que llamar ni escribir desde cero.
 */
(function () {
  PetCare.mensajeWhatsApp = function (proveedor) {
    const u = PetCare.estado.usuario;
    const presentacion = u ? `Hola, mi nombre es ${u.nombre}.` : "Hola.";
    const servicio = proveedor.categoria === "veterinaria" ? "una consulta para mi mascota" : "información de sus servicios";
    return `${presentacion} Los encontré en PetCare y quisiera ${servicio}. ¿Tienen disponibilidad?`;
  };

  PetCare.enlaceWhatsApp = function (proveedor) {
    return `https://wa.me/${proveedor.telefono}?text=${encodeURIComponent(PetCare.mensajeWhatsApp(proveedor))}`;
  };

  PetCare.pintarContacto = function (zona, proveedor) {
    zona.innerHTML = `
      <a class="boton whatsapp" id="btnWhatsApp" href="${PetCare.enlaceWhatsApp(proveedor)}" target="_blank" rel="noopener">
        💬 Contactar por WhatsApp
      </a>
      <p class="meta" style="margin-top:6px;max-width:260px">Se abrirá WhatsApp con un mensaje ya escrito.</p>`;

    // Guarda el historial de contactos para mostrarlo en "Mi cuenta"
    zona.querySelector("#btnWhatsApp").addEventListener("click", () => {
      const historial = PetCare.leer("petcare_contactados") || [];
      historial.push({ id: proveedor.id, nombre: proveedor.nombre, fecha: new Date().toISOString() });
      PetCare.guardar("petcare_contactados", historial.slice(-20));
    });
  };
})();
