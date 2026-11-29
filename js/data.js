/*
 * PetCare - Datos de ejemplo
 * Proveedores ficticios usados para demostrar el funcionamiento del directorio.
 * Horario: [hora de apertura, hora de cierre] en formato 24 h. null = cerrado ese día.
 * Días: 0 = domingo ... 6 = sábado.
 */
const CATEGORIAS = [
  { id: "veterinaria", nombre: "Veterinaria", icono: "🩺" },
  { id: "peluqueria", nombre: "Peluquería", icono: "✂️" },
  { id: "paseo", nombre: "Paseo", icono: "🦮" },
  { id: "guarderia", nombre: "Guardería", icono: "🏠" }
];

const HORARIO_COMERCIAL = { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 13] };
const HORARIO_24H = { 0: [0, 24], 1: [0, 24], 2: [0, 24], 3: [0, 24], 4: [0, 24], 5: [0, 24], 6: [0, 24] };

const PROVEEDORES = [
  {
    id: 1, nombre: "Clínica Veterinaria Huellitas", categoria: "veterinaria",
    barrio: "Centro", direccion: "Calle 18 # 25-40", telefono: "573001112233",
    calificacion: 4.8, resenas: 126, urgencias24h: true, horario: HORARIO_24H,
    descripcion: "Clínica con atención de urgencias las 24 horas, cirugía, laboratorio clínico y hospitalización.",
    servicios: [["Consulta general", 45000], ["Vacunación", 35000], ["Urgencias", 80000]],
    comentarios: ["Me atendieron a las 2 a. m. sin problema.", "Muy buen trato con mi gata."]
  },
  {
    id: 2, nombre: "VetSalud Animal", categoria: "veterinaria",
    barrio: "Las Cuadras", direccion: "Carrera 27 # 14-12", telefono: "573002223344",
    calificacion: 4.3, resenas: 58, urgencias24h: false, horario: HORARIO_COMERCIAL,
    descripcion: "Consulta médica, vacunación, desparasitación y control de peso.",
    servicios: [["Consulta general", 40000], ["Desparasitación", 25000]],
    comentarios: ["Buenos precios.", "A veces hay que esperar un poco."]
  },
  {
    id: 3, nombre: "Centro Médico Patitas", categoria: "veterinaria",
    barrio: "Palermo", direccion: "Calle 20 # 37-05", telefono: "573003334455",
    calificacion: 4.6, resenas: 91, urgencias24h: true, horario: HORARIO_24H,
    descripcion: "Especialistas en medicina felina y canina, con servicio de urgencias permanente.",
    servicios: [["Consulta especializada", 70000], ["Ecografía", 90000]],
    comentarios: ["Salvaron a mi perro.", "Instalaciones muy limpias."]
  },
  {
    id: 4, nombre: "Estética Canina Glamour", categoria: "peluqueria",
    barrio: "San Ignacio", direccion: "Carrera 30 # 10-55", telefono: "573004445566",
    calificacion: 4.7, resenas: 74, urgencias24h: false, horario: HORARIO_COMERCIAL,
    descripcion: "Baño, corte de raza, corte de uñas y limpieza de oídos.",
    servicios: [["Baño perro pequeño", 30000], ["Baño y corte", 50000], ["Corte de uñas", 12000]],
    comentarios: ["Mi perrita quedó hermosa.", "Puntuales con la entrega."]
  },
  {
    id: 5, nombre: "Peluquería Mascotas Felices", categoria: "peluqueria",
    barrio: "Pandiaco", direccion: "Calle 12 # 40-20", telefono: "573005556677",
    calificacion: 4.1, resenas: 33, urgencias24h: false, horario: HORARIO_COMERCIAL,
    descripcion: "Peluquería para perros y gatos con productos hipoalergénicos.",
    servicios: [["Baño gato", 35000], ["Baño medicado", 40000]],
    comentarios: ["Buen servicio, aunque algo demorado."]
  },
  {
    id: 6, nombre: "Paseos Don Lucas", categoria: "paseo",
    barrio: "Torobajo", direccion: "Atiende a domicilio", telefono: "573006667788",
    calificacion: 4.9, resenas: 40, urgencias24h: false,
    horario: { 0: [7, 12], 1: [6, 19], 2: [6, 19], 3: [6, 19], 4: [6, 19], 5: [6, 19], 6: [7, 15] },
    descripcion: "Paseos individuales y grupales de 30 o 60 minutos, con reporte por fotos.",
    servicios: [["Paseo 30 min", 12000], ["Paseo 60 min", 20000]],
    comentarios: ["Muy responsable.", "Mi perro lo adora."]
  },
  {
    id: 7, nombre: "Camina Conmigo", categoria: "paseo",
    barrio: "Centro", direccion: "Atiende a domicilio", telefono: "573007778899",
    calificacion: 4.4, resenas: 22, urgencias24h: false, horario: HORARIO_COMERCIAL,
    descripcion: "Paseadora certificada en primeros auxilios caninos.",
    servicios: [["Paseo 45 min", 15000]],
    comentarios: ["Siempre manda la ubicación del recorrido."]
  },
  {
    id: 8, nombre: "Hotel Canino El Refugio", categoria: "guarderia",
    barrio: "Chapultepec", direccion: "Vía a Catambuco km 3", telefono: "573008889900",
    calificacion: 4.5, resenas: 67, urgencias24h: false,
    horario: { 0: [9, 17], 1: [7, 19], 2: [7, 19], 3: [7, 19], 4: [7, 19], 5: [7, 19], 6: [8, 17] },
    descripcion: "Guardería de día y hotel con zonas verdes, cámaras y transporte.",
    servicios: [["Guardería día", 35000], ["Noche de hotel", 55000]],
    comentarios: ["Excelente espacio verde.", "Mandan fotos todo el día."]
  },
  {
    id: 9, nombre: "Guardería Mi Mejor Amigo", categoria: "guarderia",
    barrio: "Las Cuadras", direccion: "Calle 16 # 29-31", telefono: "573009990011",
    calificacion: 3.9, resenas: 18, urgencias24h: false, horario: HORARIO_COMERCIAL,
    descripcion: "Guardería para perros pequeños y medianos en el centro de la ciudad.",
    servicios: [["Guardería medio día", 20000], ["Guardería día", 30000]],
    comentarios: ["Cerca de mi trabajo, muy práctico."]
  }
];
