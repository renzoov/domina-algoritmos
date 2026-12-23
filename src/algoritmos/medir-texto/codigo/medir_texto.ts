// @mostrar
const texto: string = 'año👍';
const largo: number = texto.length;                        // 5: unidades de UTF-16
const puntos: number[] = [...texto].map((c) => c.codePointAt(0)!);
const datos: Uint8Array = new TextEncoder().encode(texto);  // los bytes
// @fin

console.log(puntos.length, datos.length);
console.log(puntos.join(' '));

export { largo };
