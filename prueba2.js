
const fs = require("node:fs"); // Importamos el módulo fs para manejar archivos.
const path = require("node:path"); // Importamos el módulo path para trabajar con rutas.

console.log("1. Inicio"); // Empezamos la parte de lectura de archivos.

const contenidoSincronico = fs.readFileSync(__filename, "utf8"); // Leemos el archivo actual de forma síncrona y lo guardamos en memoria.
console.log(`2. Lectura bloqueante: ${contenidoSincronico.length} caracteres`); // Mostramos la cantidad de caracteres del archivo.

fs.readFile(__filename, "utf8", (error, contenidoAsincronico) => {
  // Leemos el archivo de forma asíncrona y ejecutamos una función cuando termine.
  if (error) {
    // Si hubo un error, entramos aquí.
    console.error("No se pudo leer el archivo"); // Mostramos el mensaje de error.
    return; // Salimos de la función para no continuar.
  }

  console.log(
    `4. Lectura no bloqueante: ${contenidoAsincronico.length} caracteres`,
  ); // Si todo salió bien, mostramos cuántos caracteres tiene.
});

console.log("3. El código principal continúa"); // El programa sigue adelante aunque la lectura asíncrona aún no terminó.
