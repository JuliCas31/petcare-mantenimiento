# Historias de usuario – PetCare

Proyecto: **PetCare**, directorio web de servicios para mascotas (veterinarias, peluquerías, paseadores y guarderías).
Usuario principal: dueño de mascota con poco tiempo, que prefiere resolver todo desde el celular.

Cada historia se implementó en su propia rama de Git (`hu1-registro`, `hu2-directorio`, `hu3-filtros`, `hu4-perfil`, `hu5-whatsapp`) y luego se integró a la rama `main`.

---

## HU1 – Registro e inicio de sesión

**Como** dueño de mascota, **quiero** registrarme e iniciar sesión, **para** guardar mis datos y acceder rápido a los servicios.

**Prioridad:** Alta · **Estimación:** 3 puntos · **Archivo:** `js/hu1-registro.js`

**Criterios de aceptación**
1. El formulario de registro pide nombre, correo, contraseña, confirmación y aceptación de términos.
2. El sistema rechaza correos inválidos, contraseñas de menos de 8 caracteres, contraseñas que no coinciden y correos ya registrados, mostrando un mensaje claro.
3. La contraseña nunca se guarda en texto plano.
4. Con correo y contraseña correctos, el usuario entra al panel principal; si son incorrectos, se muestra "Correo o contraseña incorrectos".
5. Existe la opción "Explorar sin registrarme".
6. Desde "Mi cuenta" el usuario puede cerrar sesión.

---

## HU2 – Directorio por categorías

**Como** dueño de mascota, **quiero** ver los servicios organizados por categorías, **para** encontrar rápido lo que necesito.

**Prioridad:** Alta · **Estimación:** 3 puntos · **Archivo:** `js/hu2-directorio.js`

**Criterios de aceptación**
1. El panel principal muestra las categorías Veterinaria, Peluquería, Paseo y Guardería, con el número de proveedores de cada una.
2. Al tocar una categoría se listan solo sus proveedores.
3. Cada proveedor del listado muestra nombre, categoría, barrio, calificación, número de reseñas y si está abierto ahora.
4. Se puede cambiar de categoría desde la pantalla de resultados sin volver al inicio.

---

## HU3 – Búsqueda y filtros

**Como** dueño de mascota, **quiero** buscar por nombre y filtrar por "abierto ahora", urgencias 24 h y calificación, **para** elegir sin llamar a varios lugares.

**Prioridad:** Media · **Estimación:** 5 puntos · **Archivo:** `js/hu3-filtros.js`

**Criterios de aceptación**
1. La búsqueda por texto encuentra coincidencias en el nombre o el barrio del proveedor.
2. El filtro "Abierto ahora" usa el horario del proveedor y la hora actual del dispositivo.
3. El filtro "Urgencias 24 h" muestra solo proveedores con atención permanente.
4. Se puede filtrar por calificación mínima (4.0 o 4.5) y ordenar por calificación, número de reseñas o nombre.
5. Si no hay resultados, se muestra un mensaje que sugiere quitar filtros, y el botón "Limpiar filtros" los restablece.

---

## HU4 – Perfil del proveedor

**Como** dueño de mascota, **quiero** ver el perfil completo de un proveedor, **para** decidir con confianza.

**Prioridad:** Media · **Estimación:** 3 puntos · **Archivo:** `js/hu4-perfil.js`

**Criterios de aceptación**
1. El perfil muestra nombre, categoría, barrio, dirección, descripción y estado (abierto o cerrado).
2. Incluye una tabla de servicios con precios en pesos colombianos.
3. Muestra el horario de toda la semana, resaltando el día actual.
4. Muestra la calificación, el número de reseñas y comentarios de clientes.
5. Tiene un enlace para volver a los resultados.

---

## HU5 – Contacto por WhatsApp

**Como** dueño de mascota, **quiero** contactar al proveedor por WhatsApp con un mensaje ya redactado, **para** agendar sin llamar ni escribir desde cero.

**Prioridad:** Alta · **Estimación:** 2 puntos · **Archivo:** `js/hu5-whatsapp.js`

**Criterios de aceptación**
1. El perfil del proveedor tiene el botón "Contactar por WhatsApp".
2. El botón abre WhatsApp (web o app) con el número del proveedor y un mensaje predeterminado que menciona PetCare.
3. Si el usuario inició sesión, el mensaje incluye su nombre.
4. Cada contacto queda registrado en "Mi cuenta" con el nombre del proveedor y la fecha.
