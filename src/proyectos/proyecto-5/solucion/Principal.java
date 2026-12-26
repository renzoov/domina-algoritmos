// Compresor de archivos: solución.
import java.util.zip.GZIPOutputStream;

// @parte bytes
/** Un byte, para leerlo: la letra si se puede ver, y si no, en hexadecimal */
String nombre(int b) { return b >= 33 && b <= 126 ? "" + (char) b : "%02x".formatted(b); }
String hexadecimal(byte[] datos) { return HexFormat.of().formatHex(datos); }
byte[] desdeHexadecimal(String texto) { return HexFormat.of().parseHex(texto); }
// @fin

// @parte huffman
record Trozo(int veces, int turno, List<Integer> hojas) {}

/** De cada byte que aparece, cuántos bits mide su código */
TreeMap<Integer, Integer> largos(byte[] datos) {
    var veces = new int[256];
    for (byte b : datos) veces[b & 255]++; // en Java los bytes van de -128 a 127
    var monton = new PriorityQueue<Trozo>(Comparator.comparingInt(Trozo::veces).thenComparingInt(Trozo::turno));
    var largo = new TreeMap<Integer, Integer>();
    for (int b = 0; b < 256; b++)
        if (veces[b] > 0) {
            monton.add(new Trozo(veces[b], b, List.of(b)));
            largo.put(b, 0);
        }
    if (largo.size() == 1) largo.replaceAll((b, n) -> 1);
    for (int turno = 256; monton.size() > 1; turno++) {
        Trozo a = monton.remove(), b = monton.remove();
        var hojas = new ArrayList<>(a.hojas());
        hojas.addAll(b.hojas());
        for (int h : hojas) largo.merge(h, 1, Integer::sum); // todos bajan un piso
        monton.add(new Trozo(a.veces() + b.veces(), turno, hojas));
    }
    return largo;
}

/** Los códigos, solo a partir de los largos: por orden, sumando uno */
LinkedHashMap<Integer, String> codigos(TreeMap<Integer, Integer> largo) {
    var sale = new LinkedHashMap<Integer, String>();
    long codigo = 0;
    int antes = 0;
    for (int b : largo.keySet().stream().sorted(Comparator.comparing(largo::get)).toList()) { // a igual largo, por número
        int n = largo.get(b);
        codigo <<= n - antes;
        String c = Long.toBinaryString(codigo++);
        sale.put(b, "0".repeat(n - c.length()) + c);
        antes = n;
    }
    return sale;
}
// @fin

// @parte lz77
int VENTANA = 4096, MINIMO = 3, MAXIMO = 18, INTENTOS = 64;
/** Un byte suelto (distancia 0) o una copia */
record Ficha(int distancia, int valor) {}

int trio(byte[] d, int i) { return (d[i] & 255) << 16 | (d[i + 1] & 255) << 8 | d[i + 2] & 255; }

List<Ficha> fichas(byte[] datos) {
    var vistos = new HashMap<Integer, List<Integer>>(); // trío de bytes -> posiciones
    var sale = new ArrayList<Ficha>();
    for (int i = 0; i < datos.length; ) {
        int mejor = 0, distancia = 0;
        var donde = i + 2 < datos.length ? vistos.getOrDefault(trio(datos, i), List.of()) : List.<Integer>of();
        for (int k = donde.size() - 1; k >= Math.max(0, donde.size() - INTENTOS) && i - donde.get(k) <= VENTANA; k--) {
            int n = 0, p = donde.get(k);
            while (n < MAXIMO && i + n < datos.length && datos[p + n] == datos[i + n]) n++;
            if (n > mejor) {
                mejor = n;
                distancia = i - p;
            }
        }
        int avanza = mejor >= MINIMO ? mejor : 1;
        sale.add(mejor >= MINIMO ? new Ficha(distancia, mejor) : new Ficha(0, datos[i] & 255));
        for (int k = i; k < Math.min(i + avanza, datos.length - 2); k++) vistos.computeIfAbsent(trio(datos, k), x -> new ArrayList<>()).add(k);
        i += avanza;
    }
    return sale;
}

byte[] deshace(List<Ficha> fs) {
    var sale = new byte[fs.stream().mapToInt(f -> f.distancia() == 0 ? 1 : f.valor()).sum()];
    int n = 0;
    for (Ficha f : fs) {
        if (f.distancia() == 0) sale[n++] = (byte) f.valor();
        else for (int k = 0; k < f.valor(); k++, n++) sale[n] = sale[n - f.distancia()]; // byte a byte: la copia puede pisarse a sí misma
    }
    return sale;
}
// @fin

// @parte junta
/** Grupos de 8 fichas. Delante, un byte que dice cuáles son copias */
byte[] lzABytes(byte[] datos) {
    var sale = new ByteArrayOutputStream();
    var fs = fichas(datos);
    for (int i = 0; i < fs.size(); i += 8) {
        int marca = 0;
        var grupo = new ByteArrayOutputStream();
        for (int k = 0; k < 8 && i + k < fs.size(); k++) {
            Ficha f = fs.get(i + k);
            if (f.distancia() == 0) grupo.write(f.valor());
            else { // 12 bits de distancia y 4 de largo
                marca |= 1 << k;
                int junto = f.distancia() - 1 << 4 | f.valor() - MINIMO;
                grupo.write(junto >> 8);
                grupo.write(junto);
            }
        }
        sale.write(marca);
        sale.writeBytes(grupo.toByteArray());
    }
    return sale.toByteArray();
}

byte[] bytesALz(byte[] datos) {
    var fs = new ArrayList<Ficha>();
    for (int i = 0; i < datos.length; ) {
        int marca = datos[i++];
        for (int k = 0; k < 8 && i < datos.length; k++) {
            if ((marca >> k & 1) == 0) fs.add(new Ficha(0, datos[i++] & 255));
            else {
                int junto = (datos[i] & 255) << 8 | datos[i + 1] & 255;
                fs.add(new Ficha((junto >> 4) + 1, (junto & 15) + MINIMO));
                i += 2;
            }
        }
    }
    return deshace(fs);
}

/** Cuántos bytes son, la tabla de largos y los bits, de ocho en ocho */
byte[] huffABytes(byte[] datos) {
    var sale = new ByteArrayOutputStream();
    for (int k = 24; k >= 0; k -= 8) sale.write(datos.length >> k);
    if (datos.length == 0) return sale.toByteArray();
    var largo = largos(datos);
    var codigo = codigos(largo);
    sale.write(largo.size() - 1);
    largo.forEach((b, n) -> { sale.write(b); sale.write(n); });
    int llevo = 0, cuantos = 0;
    for (byte b : datos)
        for (char bit : codigo.get(b & 255).toCharArray()) {
            llevo = llevo << 1 | bit - '0';
            if (++cuantos % 8 == 0) sale.write(llevo);
        }
    if (cuantos % 8 > 0) sale.write(llevo << 8 - cuantos % 8); // se rellena hasta completar el último byte
    return sale.toByteArray();
}

byte[] bytesAHuff(byte[] datos) {
    int total = 0;
    for (int i = 0; i < 4; i++) total = total << 8 | datos[i] & 255;
    if (total == 0) return new byte[0];
    int fin = 5 + 2 * ((datos[4] & 255) + 1);
    var largo = new TreeMap<Integer, Integer>();
    for (int i = 5; i < fin; i += 2) largo.put(datos[i] & 255, datos[i + 1] & 255);
    var deCodigo = new HashMap<String, Integer>();
    codigos(largo).forEach((b, c) -> deCodigo.put(c, b));
    var sale = new ByteArrayOutputStream();
    var llevo = new StringBuilder();
    for (int i = fin; i < datos.length; i++)
        for (int k = 7; k >= 0 && sale.size() < total; k--) {
            Integer b = deCodigo.get(llevo.append(datos[i] >> k & 1).toString());
            if (b != null) {
                sale.write(b);
                llevo.setLength(0);
            }
        }
    return sale.toByteArray();
}

byte[] comprime(byte[] datos) {
    var sale = new ByteArrayOutputStream();
    sale.writeBytes("DA1".getBytes());
    sale.writeBytes(huffABytes(lzABytes(datos)));
    return sale.toByteArray();
}

byte[] descomprime(byte[] datos) {
    if (datos.length < 3 || datos[0] != 'D' || datos[1] != 'A' || datos[2] != '1') throw new IllegalArgumentException("no es un archivo de este programa");
    return bytesALz(bytesAHuff(Arrays.copyOfRange(datos, 3, datos.length)));
}
// @fin

// @parte etapas
String etapas(byte[] datos) {
    var sale = new ArrayList<String>();
    BiConsumer<String, Integer> pon = (que, n) -> sale.add(que + " " + n + " bytes, " + 100L * n / Math.max(1, datos.length) + "%");
    pon.accept("original", datos.length);
    pon.accept("solo lz77", lzABytes(datos).length);
    pon.accept("solo huffman", huffABytes(datos).length);
    pon.accept("los dos", comprime(datos).length);
    return String.join("\n", sale);
}
// @fin

// @parte azar
long s;
int dado(int tope) { return (int) ((s = s * 48271 % 2147483647) % tope); }

String azar(long semilla, int n) {
    s = semilla;
    for (int vez = 0; vez < n; vez++) {
        int letras = new int[] {1, 2, 4, 256}[vez % 4]; // todo igual, casi igual, pocas letras, ruido
        var datos = new byte[dado(300)];
        for (int i = 0; i < datos.length; i++) datos[i] = (byte) dado(letras);
        if (!Arrays.equals(descomprime(comprime(datos)), datos)) return "falla en el " + vez + ": " + hexadecimal(datos);
    }
    return "bien";
}
// @fin

// @parte gzip
byte[] conGzip(byte[] datos) {
    var sale = new ByteArrayOutputStream();
    try (var g = new GZIPOutputStream(sale)) { g.write(datos); } catch (IOException e) { throw new UncheckedIOException(e); }
    return sale.toByteArray();
}

String mide(UnaryOperator<byte[]> hace, byte[] datos) {
    long t = System.nanoTime();
    int n = hace.apply(datos).length;
    return n + " bytes en " + (System.nanoTime() - t) / 1000000 + " ms";
}

String comparaGzip(byte[] datos) { return "mio " + mide(this::comprime, datos) + "\ngzip " + mide(this::conGzip, datos); }
// @fin

String ordenBytes(byte[] datos) {
    var sale = new StringJoiner(" ");
    for (byte b : datos) sale.add("%02x".formatted(b));
    return sale.toString();
}
String ordenHuffman(byte[] datos) {
    var cod = codigos(largos(datos));
    var veces = new int[256];
    for (byte b : datos) veces[b & 255]++;
    var sale = new ArrayList<String>();
    int bits = 0;
    for (var e : cod.entrySet()) {
        sale.add(nombre(e.getKey()) + " " + veces[e.getKey()] + " " + e.getValue());
        bits += veces[e.getKey()] * e.getValue().length();
    }
    sale.add(8 * datos.length + " bits -> " + bits);
    return String.join("\n", sale);
}

String haz(String orden, String[] a) throws IOException {
    byte[] texto = String.join(" ", a).getBytes("UTF-8");
    switch (orden) {
        case "bytes": return ordenBytes(texto);
        case "huffman": return ordenHuffman(texto);
        case "lz77": return fichas(texto).stream().map(f -> f.distancia() == 0 ? nombre(f.valor()) : "(" + f.distancia() + "," + f.valor() + ")").collect(Collectors.joining(" "));
        case "comprime": return hexadecimal(comprime(texto));
        case "descomprime": return new String(descomprime(desdeHexadecimal(a[0])), "UTF-8");
        case "iguales": return Files.mismatch(Path.of(a[0]), Path.of(a[1])) < 0 ? "si" : "no";
        case "azar": return azar(Long.parseLong(a[0]), Integer.parseInt(a[1]));
    }
    byte[] datos = Files.readAllBytes(Path.of(a[0]));
    if (orden.equals("etapas")) return etapas(datos);
    if (orden.equals("gzip")) return comparaGzip(datos);
    try {
        byte[] sale = orden.equals("guarda") ? comprime(datos) : descomprime(datos);
        Files.write(Path.of(a[1]), sale);
        return orden.equals("guarda") ? datos.length + " -> " + sale.length + " bytes" : sale.length + " bytes";
    } catch (IllegalArgumentException e) { return e.getMessage(); }
}

void main() throws IOException {
    var entra = new BufferedReader(new InputStreamReader(System.in, "UTF-8"));
    for (String linea; (linea = entra.readLine()) != null; ) {
        if (linea.isBlank()) continue;
        String[] partes = linea.strip().split("\\s+");
        String sale = haz(partes[0], Arrays.copyOfRange(partes, 1, partes.length));
        if (!sale.isEmpty()) IO.println(sale);
    }
}
