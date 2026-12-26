// Un .zip sencillo: archivos de texto comprimidos con deflate. Sin fecha, para que salga siempre idéntico.
import { crc32, deflateRawSync } from 'node:zlib';

export function zip(archivos: [nombre: string, texto: string][]): Uint8Array<ArrayBuffer> {
  const trozos: Buffer[] = [], indice: Buffer[] = [];
  let donde = 0;
  for (const [nombre, texto] of archivos) {
    const n = Buffer.from(nombre), datos = Buffer.from(texto), c = deflateRawSync(datos, { level: 9 }), comun = Buffer.alloc(26);
    // Versión, nombres en UTF-8, deflate, 1 de enero de 2026, huella, tamaños y largo del nombre
    comun.writeUInt16LE(20, 0); comun.writeUInt16LE(0x0800, 2); comun.writeUInt16LE(8, 4); comun.writeUInt16LE(((2026 - 1980) << 9) | (1 << 5) | 1, 8);
    comun.writeUInt32LE(crc32(datos), 10); comun.writeUInt32LE(c.length, 14); comun.writeUInt32LE(datos.length, 18); comun.writeUInt16LE(n.length, 22);
    const cola = Buffer.alloc(14);
    // Los .sh salen con permiso de ejecución
    cola.writeUInt32LE(((nombre.endsWith('.sh') ? 0o100755 : 0o100644) << 16) >>> 0, 6); cola.writeUInt32LE(donde, 10);
    indice.push(Buffer.from('PK\x01\x02', 'latin1'), Buffer.from([20, 3]), comun, cola, n);
    trozos.push(Buffer.from('PK\x03\x04', 'latin1'), comun, n, c);
    donde += 30 + n.length + c.length;
  }
  const centro = Buffer.concat(indice), fin = Buffer.alloc(22);
  fin.write('PK\x05\x06', 'latin1'); fin.writeUInt16LE(archivos.length, 8); fin.writeUInt16LE(archivos.length, 10); fin.writeUInt32LE(centro.length, 12); fin.writeUInt32LE(donde, 16);
  return new Uint8Array(Buffer.concat([...trozos, centro, fin]));
}
