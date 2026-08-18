const ruta = process.argv[0] ?? "ruta"; // Guardamos la ruta de Node.js; si no existe, usamos 'ruta'.
const ruta1 = process.argv[1] ?? "ruta2"; // Guardamos el primer argumento del script; si no existe, usamos 'ruta2'.
const nombre = process.argv[2]; // Guardamos el segundo argumento, por ejemplo el nombre ingresado en la consola.
console.log(`Hola, ${nombre} en ${ruta} y ${ruta1}`); // Mostramos un saludo con esos valores.

console.log("1. Comienza el programa"); // Indicamos que el programa ha comenzado.

setTimeout(() => {
  // Ejecuta esta función después de un tiempo especificado.
  console.log("3. Se ejecuta la tarea programada"); // Este mensaje aparece después de 3 segundos.
}, 3000); // 3000 milisegundos = 3 segundos.

console.log("2. Termina el código principal"); // Este mensaje sale inmediatamente, antes que el timeout.
