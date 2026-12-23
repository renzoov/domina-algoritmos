// @mostrar
const texto = 'año👍';
const largo = texto.length;                              // 5: unidades de UTF-16
const puntos = [...texto].map((c) => c.codePointAt(0));  // de punto en punto
const datos = new TextEncoder().encode(texto);           // los bytes
// @fin

console.log(puntos.length, datos.length);
console.log(puntos.join(' '));
