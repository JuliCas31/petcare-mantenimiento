# 🐾 PetCare

Directorio web de servicios para mascotas: veterinarias, peluquerías, paseadores y guarderías.
Proyecto académico del módulo **Mantenimiento de Software** (Corporación Universitaria Iberoamericana), desarrollado con control de versiones en Git y GitHub.

## Funcionalidades

| Historia | Funcionalidad | Archivo |
|---|---|---|
| HU1 | Registro, inicio de sesión y modo invitado | `js/hu1-registro.js` |
| HU2 | Directorio por categorías | `js/hu2-directorio.js` |
| HU3 | Búsqueda, filtros y orden | `js/hu3-filtros.js` |
| HU4 | Perfil del proveedor | `js/hu4-perfil.js` |
| HU5 | Contacto por WhatsApp con mensaje predeterminado | `js/hu5-whatsapp.js` |

El detalle de cada historia y sus criterios de aceptación está en [`docs/historias-de-usuario.md`](docs/historias-de-usuario.md).

## Cómo ejecutarlo

No necesita instalación. Descarga o clona el repositorio y abre `index.html` en el navegador.

```bash
git clone <URL-del-repositorio>
```

## Tecnologías

- HTML5, CSS3 y JavaScript (sin librerías externas).
- `localStorage` del navegador para usuarios de prueba e historial de contactos.
- Git y GitHub para el control de versiones (una rama por historia de usuario).

## Estructura

```
petcare/
├── index.html
├── css/styles.css
├── js/
│   ├── data.js            # Proveedores de ejemplo
│   ├── app.js             # Núcleo: enrutador y utilidades
│   └── hu1 ... hu5        # Una funcionalidad por historia de usuario
└── docs/historias-de-usuario.md
```

> Los proveedores son ficticios y se usan solo con fines académicos.
