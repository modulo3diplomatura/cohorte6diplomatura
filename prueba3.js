
const fs = require("node:fs"); // Importamos el módulo fs para manejar archivos.
const path = require("node:path"); // Importamos el módulo path para trabajar con rutas.

const libro = {
  // Creamos un objeto llamado libro con varias propiedades relacionadas.
  titulo: "La ciudad de las nubes", // Título del libro.
  autor: "Marina Solís", // Nombre del autor.
  anio: 2022, // Año de publicación.
  generos: ["Fantasía", "Aventura"], // Lista de géneros del libro.
  disponible: false, // Indica si el libro está disponible.
};

const generosComoTexto = libro.generos.join(", "); // Convertimos el array de géneros en un texto separado por comas.
const estado = libro.disponible ? "Disponible" : "No disponible"; // Si disponible es true, muestra "Disponible"; si es false, muestra "No disponible".

const ficha = `FICHA DE LIBRO
==============
Título: ${libro.titulo}
Autoría: ${libro.autor}
Año: ${libro.anio}
Géneros: ${generosComoTexto}
Estado: ${estado}
`; // Creamos un texto formateado con la información del libro.

const carpetaSalida = path.join(__dirname, "salida"); // Creamos la ruta de una carpeta llamada 'salida' dentro del directorio actual.
const rutaArchivo = path.join(carpetaSalida, "ficha-libro.txt"); // Creamos la ruta completa para el archivo que vamos a guardar.

fs.mkdirSync(carpetaSalida, { recursive: true }); // Creamos la carpeta si no existe.
fs.writeFileSync(rutaArchivo, ficha, "utf8"); // Guardamos el contenido de la ficha dentro del archivo.

console.log(ficha); // Mostramos la ficha completa en la consola.
console.log(`Archivo generado en: ${rutaArchivo}`); // Mostramos la ruta exacta del archivo creado.
