/* Categoría: Horas de conexión
   Para agregar un reporte: copia un bloque { title, desc, url } dentro de "reports". */
HITSS.categories.push({
  slug:  "horas-conexion",
  name:  "Horas de conexión",
  color: "#E52727",   // punto de color en la barra lateral
  theme: "c-red",                  // c-red | c-black | c-wine  (ver css/cards.css)
  reports: [
    {
      title: "Horas de conexión – Coordinadores",
      desc:  "Resumen diario de horas en cola, cumplimiento de meta (8h) y tardanza por supervisor senior y coordinador.",
      url:   "https://app.powerbi.com/view?r=eyJrIjoiODk0ZDNlNTYtNTI1YS00NWUwLWE0YTYtYzZjZTgxMGIyNDYxIiwidCI6IjVmZDU0NjBhLWI0MjUtNDlkZS05YmQwLWZjZDI2MjcwZDMwYyIsImMiOjR9"
    }
  ]
});
