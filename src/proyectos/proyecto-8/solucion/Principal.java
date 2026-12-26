// Base de datos clave-valor: solución.
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;

long semilla = 2026;
int azar(int tope) { return (int) ((semilla = semilla * 48271 % 2147483647) % tope); }

record Pareja(String clave, String valor) {}

interface Almacen {
    void pon(String clave, String valor) throws IOException;
    String dame(String clave) throws IOException;
    boolean borra(String clave) throws IOException;
    List<Pareja> rango(String desde, String hasta) throws IOException;
    String datos() throws IOException;
    int cuantas();
    long trabajo();
    default void cierra() throws IOException {}
}

// @parte hash
class Entrada {
    String clave, valor;
    Entrada(String clave, String valor) { this.clave = clave; this.valor = valor; }
}

/** Cubetas con listas. Cuando hay más de 3 claves por cada 4 cubetas, el doble de cubetas */
class Hash implements Almacen {
    List<List<Entrada>> cubetas = vacias(8);
    int cuantas;
    long miradas;

    List<List<Entrada>> vacias(int n) {
        var sale = new ArrayList<List<Entrada>>();
        for (int i = 0; i < n; i++) sale.add(new ArrayList<>());
        return sale;
    }

    List<Entrada> cubeta(String clave) {
        long h = 0;
        for (byte b : clave.getBytes(StandardCharsets.UTF_8)) h = (h * 31 + (b & 255)) % 1000003;
        return cubetas.get((int) h % cubetas.size());
    }

    Entrada busca(String clave) {
        for (Entrada e : cubeta(clave)) {
            miradas++;
            if (e.clave.equals(clave)) return e;
        }
        return null;
    }

    public void pon(String clave, String valor) {
        Entrada e = busca(clave);
        if (e != null) {
            e.valor = valor;
            return;
        }
        cubeta(clave).add(new Entrada(clave, valor));
        if (++cuantas * 4 > cubetas.size() * 3) {
            var viejas = cubetas;
            cubetas = vacias(2 * viejas.size());
            for (var c : viejas) for (Entrada x : c) cubeta(x.clave).add(x); // cada una puede cambiar de cubeta
        }
    }

    public String dame(String clave) {
        Entrada e = busca(clave);
        return e == null ? null : e.valor;
    }

    public boolean borra(String clave) {
        Entrada e = busca(clave);
        if (e == null) return false;
        cubeta(clave).remove(e);
        cuantas--;
        return true;
    }

    /** Aquí no hay orden: hay que mirarlas todas */
    public List<Pareja> rango(String desde, String hasta) {
        miradas += cuantas;
        return cubetas.stream().flatMap(List::stream).filter(e -> desde.compareTo(e.clave) <= 0 && e.clave.compareTo(hasta) <= 0)
            .map(e -> new Pareja(e.clave, e.valor)).sorted(Comparator.comparing(Pareja::clave)).toList();
    }

    public String datos() { return cuantas + " claves, " + cubetas.size() + " cubetas, la mas llena " + cubetas.stream().mapToInt(List::size).max().getAsInt(); }
    public int cuantas() { return cuantas; }
    public long trabajo() { return miradas; }
}
// @fin

// @parte skip
class Eslabon {
    String clave, valor;
    List<Eslabon> sigue = new ArrayList<>(); // un siguiente por nivel
    Eslabon(String clave, String valor) { this.clave = clave; this.valor = valor; }
}

/** Lista ordenada con atajos */
class Skip implements Almacen {
    Eslabon cabeza = new Eslabon(null, null);
    int cuantas;
    long miradas;

    Skip() { cabeza.sigue.add(null); }

    /** En cada nivel, el último nodo con clave menor */
    Eslabon[] antes(String clave) {
        var sale = new Eslabon[16];
        Arrays.fill(sale, cabeza);
        Eslabon nodo = cabeza;
        for (int nivel = cabeza.sigue.size() - 1; nivel >= 0; nivel--) {
            for (Eslabon otro = nodo.sigue.get(nivel); otro != null; otro = nodo.sigue.get(nivel)) {
                miradas++;
                if (otro.clave.compareTo(clave) >= 0) break;
                nodo = otro;
            }
            sale[nivel] = nodo;
        }
        return sale;
    }

    Eslabon busca(String clave) {
        Eslabon nodo = antes(clave)[0].sigue.get(0);
        return nodo != null && nodo.clave.equals(clave) ? nodo : null;
    }

    public void pon(String clave, String valor) {
        var previos = antes(clave);
        Eslabon nodo = previos[0].sigue.get(0);
        if (nodo != null && nodo.clave.equals(clave)) {
            nodo.valor = valor;
            return;
        }
        int alto = 1;
        while (alto < 16 && azar(2) > 0) alto++; // cara o cruz para subir un nivel
        while (cabeza.sigue.size() < alto) cabeza.sigue.add(null);
        var nuevo = new Eslabon(clave, valor);
        for (int nivel = 0; nivel < alto; nivel++) nuevo.sigue.add(previos[nivel].sigue.set(nivel, nuevo));
        cuantas++;
    }

    public String dame(String clave) {
        Eslabon nodo = busca(clave);
        return nodo == null ? null : nodo.valor;
    }

    public boolean borra(String clave) {
        Eslabon nodo = busca(clave);
        if (nodo == null) return false;
        var previos = antes(clave);
        for (int nivel = 0; nivel < nodo.sigue.size(); nivel++) previos[nivel].sigue.set(nivel, nodo.sigue.get(nivel));
        cuantas--;
        return true;
    }
    // @fin

    // @parte rango
    /** Se busca la primera y se sigue por el nivel de abajo */
    public List<Pareja> rango(String desde, String hasta) {
        var sale = new ArrayList<Pareja>();
        for (Eslabon nodo = antes(desde)[0].sigue.get(0); nodo != null && nodo.clave.compareTo(hasta) <= 0; nodo = nodo.sigue.get(0)) {
            miradas++;
            sale.add(new Pareja(nodo.clave, nodo.valor));
        }
        return sale;
    }
    // @fin

    public String datos() { return cuantas + " claves, " + cabeza.sigue.size() + " niveles"; }
    public int cuantas() { return cuantas; }
    public long trabajo() { return miradas; }
}

// @parte pagina
int LARGO_CLAVE = 15, LARGO_VALOR = 31; // y un byte más, que dice cuánto se usa

/** Una página. En una hoja, valores y la hoja siguiente. En un nodo interno, hijos */
class Nodo {
    int pagina, sigue;
    boolean hoja, sucio = true;
    List<String> claves = new ArrayList<>(), valores = new ArrayList<>();
    List<Integer> hijos = new ArrayList<>();

    Nodo(int pagina, boolean hoja) { this.pagina = pagina; this.hoja = hoja; }

    void texto(ByteBuffer b, int donde, String t) {
        byte[] x = t.getBytes(StandardCharsets.UTF_8);
        b.put(donde, (byte) x.length).put(donde + 1, x);
    }

    byte[] aBytes(int tamano) {
        var b = ByteBuffer.allocate(tamano).put(0, (byte) (hoja ? 1 : 0)).putShort(1, (short) claves.size()).putInt(3, hoja ? sigue : hijos.get(0));
        for (int i = 0; i < claves.size(); i++) {
            int donde = 8 + i * (hoja ? 48 : 20);
            texto(b, donde, claves.get(i));
            if (hoja) texto(b, donde + 16, valores.get(i));
            else b.putInt(donde + 16, hijos.get(i + 1));
        }
        return b.array();
    }
}

String texto(byte[] x, int donde) { return new String(x, donde + 1, x[donde], StandardCharsets.UTF_8); }

Nodo deBytes(int pagina, byte[] x) {
    var b = ByteBuffer.wrap(x);
    var n = new Nodo(pagina, x[0] == 1);
    n.sucio = false;
    if (n.hoja) n.sigue = b.getInt(3);
    else n.hijos.add(b.getInt(3));
    for (int i = 0; i < b.getShort(1); i++) {
        int donde = 8 + i * (n.hoja ? 48 : 20);
        n.claves.add(texto(x, donde));
        if (n.hoja) n.valores.add(texto(x, donde + 16));
        else n.hijos.add(b.getInt(donde + 16));
    }
    return n;
}
// @fin

// @parte cache
/** El archivo, partido en páginas iguales, con las últimas usadas en memoria */
class Paginas {
    RandomAccessFile archivo;
    int tamano, caben;
    long leidas;
    LinkedHashMap<Integer, Nodo> memoria = new LinkedHashMap<>(); // de la más olvidada a la más reciente

    Paginas(RandomAccessFile archivo, int tamano, int caben) { this.archivo = archivo; this.tamano = tamano; this.caben = caben; }

    Nodo lee(int pagina) throws IOException {
        Nodo n = memoria.get(pagina);
        if (n == null) {
            var x = new byte[tamano];
            archivo.seek((long) pagina * tamano);
            archivo.readFully(x);
            leidas++;
            n = deBytes(pagina, x);
        }
        recuerda(n);
        return n;
    }

    /** No escribe todavía: la marca como cambiada */
    void guarda(Nodo n) throws IOException {
        n.sucio = true;
        recuerda(n);
    }

    void recuerda(Nodo n) throws IOException {
        memoria.putLast(n.pagina, n);
        if (memoria.size() > caben) escribe(memoria.pollFirstEntry().getValue());
    }

    void escribe(Nodo n) throws IOException {
        if (n.sucio) {
            archivo.seek((long) n.pagina * tamano);
            archivo.write(n.aBytes(tamano));
        }
        n.sucio = false;
    }

    void vacia() throws IOException {
        for (Nodo n : memoria.values()) escribe(n);
        memoria.clear();
    }
}
// @fin

// @parte arbol
record Partido(String sube, int pagina) {}

/** Árbol B+: los valores, solo en las hojas, y las hojas enlazadas */
class Disco implements Almacen {
    RandomAccessFile archivo;
    int raiz = 1, cuantas = 0, usadas = 2; // la página 0 es la portada
    Paginas paginas;

    Disco(String nombre, int tamano, int caben) throws IOException {
        archivo = new RandomAccessFile(nombre, "rw");
        if (tamano > 0) archivo.setLength(0);
        else {
            archivo.seek(4);
            tamano = archivo.readInt();
            raiz = archivo.readInt();
            cuantas = archivo.readInt();
            usadas = archivo.readInt();
        }
        paginas = new Paginas(archivo, tamano, caben);
        if (archivo.length() == 0) paginas.guarda(new Nodo(1, true));
    }

    /** Por qué hijo seguir: tantos como claves menores o iguales */
    int hijo(Nodo n, String clave) {
        int i = Collections.binarySearch(n.claves, clave);
        return i < 0 ? -i - 1 : i + 1;
    }

    Nodo hoja(String clave) throws IOException {
        Nodo n = paginas.lee(raiz);
        while (!n.hoja) n = paginas.lee(n.hijos.get(hijo(n, clave)));
        return n;
    }

    public String dame(String clave) throws IOException {
        Nodo n = hoja(clave);
        int i = Collections.binarySearch(n.claves, clave);
        return i < 0 ? null : n.valores.get(i);
    }

    public void pon(String clave, String valor) throws IOException {
        Partido p = mete(raiz, clave, valor);
        if (p == null) return;
        var arriba = new Nodo(usadas++, false); // se partió la raíz: el árbol crece por arriba
        arriba.claves.add(p.sube());
        arriba.hijos.addAll(List.of(raiz, p.pagina()));
        paginas.guarda(arriba);
        raiz = arriba.pagina;
    }

    /** Si la página se parte, devuelve la clave que sube y la página nueva */
    Partido mete(int pagina, String clave, String valor) throws IOException {
        Nodo n = paginas.lee(pagina);
        if (n.hoja) {
            int i = Collections.binarySearch(n.claves, clave);
            if (i >= 0) n.valores.set(i, valor);
            else {
                n.claves.add(-i - 1, clave);
                n.valores.add(-i - 1, valor);
                cuantas++;
            }
        } else {
            int i = hijo(n, clave);
            Partido p = mete(n.hijos.get(i), clave, valor);
            if (p == null) return null;
            n.claves.add(i, p.sube());
            n.hijos.add(i + 1, p.pagina());
        }
        Partido sale = n.claves.size() > (paginas.tamano - 8) / (n.hoja ? 48 : 20) ? parte(n) : null;
        paginas.guarda(n);
        return sale;
    }

    Partido parte(Nodo n) throws IOException {
        int m = n.claves.size() / 2;
        String sube = n.claves.get(m);
        var otro = new Nodo(usadas++, n.hoja);
        if (n.hoja) { // en las hojas, la que sube también se queda
            otro.claves.addAll(n.claves.subList(m, n.claves.size()));
            otro.valores.addAll(n.valores.subList(m, n.valores.size()));
            n.valores.subList(m, n.valores.size()).clear();
            otro.sigue = n.sigue;
            n.sigue = otro.pagina;
        } else {
            otro.claves.addAll(n.claves.subList(m + 1, n.claves.size()));
            otro.hijos.addAll(n.hijos.subList(m + 1, n.hijos.size()));
            n.hijos.subList(m + 1, n.hijos.size()).clear();
        }
        n.claves.subList(m, n.claves.size()).clear();
        paginas.guarda(otro);
        return new Partido(sube, otro.pagina);
    }

    /** Se quita de su hoja. Las páginas no se juntan, aunque queden vacías */
    public boolean borra(String clave) throws IOException {
        Nodo n = hoja(clave);
        int i = Collections.binarySearch(n.claves, clave);
        if (i < 0) return false;
        n.claves.remove(i);
        n.valores.remove(i);
        cuantas--;
        paginas.guarda(n);
        return true;
    }

    int altura() throws IOException {
        int alto = 1;
        for (Nodo n = paginas.lee(raiz); !n.hoja; n = paginas.lee(n.hijos.get(0))) alto++;
        return alto;
    }

    public void cierra() throws IOException {
        paginas.vacia();
        archivo.seek(0);
        archivo.write(ByteBuffer.allocate(paginas.tamano).put("DA8\0".getBytes()).putInt(paginas.tamano).putInt(raiz).putInt(cuantas).putInt(usadas).array());
        archivo.close();
    }
    // @fin

    // @parte rango_disco
    /** Se baja una vez y se sigue de hoja en hoja */
    public List<Pareja> rango(String desde, String hasta) throws IOException {
        var sale = new ArrayList<Pareja>();
        for (Nodo n = hoja(desde); ; n = paginas.lee(n.sigue)) {
            for (int i = 0; i < n.claves.size(); i++) {
                String clave = n.claves.get(i);
                if (clave.compareTo(hasta) > 0) return sale;
                if (clave.compareTo(desde) >= 0) sale.add(new Pareja(clave, n.valores.get(i)));
            }
            if (n.sigue == 0) return sale;
        }
    }
    // @fin

    public String datos() throws IOException { return cuantas + " claves, altura " + altura() + ", " + usadas + " paginas de " + paginas.tamano; }
    public int cuantas() { return cuantas; }
    public long trabajo() { return paginas.leidas; }
}

String TEMPORAL = "temporal.db";
String claveAlAzar(int tope) { return "k%06d".formatted(azar(tope)); }
List<String> claves(int n) {
    var sale = new ArrayList<String>();
    for (int i = 0; i < n; i++) sale.add(claveAlAzar(1000000));
    return sale;
}
Almacen crea(String que, int tamano, int caben) throws IOException {
    return que.equals("hash") ? new Hash() : que.equals("skip") ? new Skip() : new Disco(TEMPORAL, tamano, caben);
}

// @parte prueba_cache
/** De cada 5 búsquedas, 4 son de unas pocas claves muy pedidas */
String pruebaCache(int n) throws IOException {
    var disco = new Disco(TEMPORAL, 512, 64);
    var claves = claves(n);
    for (String clave : claves) disco.pon(clave, "v");
    var pide = new ArrayList<String>();
    for (int i = 0; i < 2000; i++) pide.add(claves.get(azar(5) > 0 ? azar(n / 50) : azar(n)));
    var sale = new ArrayList<String>();
    for (int caben : new int[] {2, 8, 32, 128}) {
        disco.paginas.vacia();
        disco.paginas.caben = caben;
        disco.paginas.leidas = 0;
        for (String clave : pide) disco.dame(clave);
        sale.add("cache " + caben + ": " + disco.paginas.leidas + " leidas");
    }
    disco.cierra();
    Files.delete(Path.of(TEMPORAL));
    return String.join("\n", sale);
}
// @fin

// @parte compara
String compara(int n) throws IOException {
    var claves = claves(n);
    var pide = new ArrayList<String>();
    for (int i = 0; i < 1000; i++) pide.add(claves.get(azar(n)));
    var orden = List.copyOf(new TreeSet<>(claves));
    int medio = orden.size() / 2;
    var sale = new ArrayList<String>();
    for (String nombre : List.of("hash", "skip", "disco")) {
        Almacen almacen = crea(nombre, 4096, 8);
        for (String clave : claves) almacen.pon(clave, "v");
        long antes = almacen.trabajo();
        for (String clave : pide) almacen.dame(clave);
        long despues = almacen.trabajo();
        almacen.rango(orden.get(medio), orden.get(medio + 99));
        String que = nombre.equals("disco") ? "paginas" : "claves";
        sale.add(nombre + ": 1000 busquedas " + (despues - antes) + " " + que + ", rango " + (almacen.trabajo() - despues) + " " + que);
        almacen.cierra();
    }
    Files.delete(Path.of(TEMPORAL));
    return String.join("\n", sale);
}
// @fin

// @parte azar
String pruebaAzar(int n) throws IOException {
    for (String nombre : List.of("hash", "skip", "disco")) {
        Almacen almacen = crea(nombre, 256, 3);
        var espejo = new TreeMap<String, String>();
        for (int vez = 0; vez < n; vez++) {
            String clave = claveAlAzar(150);
            int que = azar(20);
            boolean bien = true;
            if (que < 11) {
                almacen.pon(clave, "v" + vez);
                espejo.put(clave, "v" + vez);
            } else if (que < 15) bien = almacen.borra(clave) == (espejo.remove(clave) != null);
            else if (que < 18) bien = Objects.equals(almacen.dame(clave), espejo.get(clave));
            else if (que == 18) {
                String hasta = claveAlAzar(150);
                var espera = espejo.tailMap(clave).entrySet().stream().filter(e -> e.getKey().compareTo(hasta) <= 0).map(e -> new Pareja(e.getKey(), e.getValue())).toList();
                bien = almacen.rango(clave, hasta).equals(espera);
            } else if (nombre.equals("disco")) { // cerrar y volver a abrir no debe cambiar nada
                almacen.cierra();
                almacen = new Disco(TEMPORAL, 0, 3);
            }
            if (!bien || almacen.cuantas() != espejo.size()) return "falla " + nombre + " en la " + vez + ": " + clave;
        }
        almacen.cierra();
    }
    Files.delete(Path.of(TEMPORAL));
    return "bien";
}
// @fin

// @parte mide
String mide(int n) throws IOException {
    var claves = claves(n);
    var sale = new ArrayList<String>();
    for (String nombre : List.of("hash", "skip", "disco")) {
        Almacen almacen = crea(nombre, 4096, 64);
        long t0 = System.nanoTime();
        for (String clave : claves) almacen.pon(clave, "v");
        long t1 = System.nanoTime();
        for (String clave : claves) almacen.dame(clave);
        long t2 = System.nanoTime();
        almacen.cierra();
        sale.add(nombre + ": guardar " + (t1 - t0) / 1000000 + " ms, buscar " + (t2 - t1) / 1000000 + " ms");
    }
    Files.delete(Path.of(TEMPORAL));
    return String.join("\n", sale);
}
// @fin

Almacen almacen;

String haz(String orden, String[] a) throws IOException {
    switch (orden) {
        case "crea":
            semilla = 2026; // los niveles de la skip list, siempre iguales
            almacen = a[0].equals("disco") ? new Disco(a[1], Integer.parseInt(a[2]), 64) : crea(a[0], 0, 0);
            return "";
        case "abre": almacen = new Disco(a[0], 0, 64); return "";
        case "cierra": almacen.cierra(); return "";
        case "pon": {
            String valor = String.join(" ", Arrays.copyOfRange(a, 1, a.length));
            if (almacen instanceof Disco && (a[0].getBytes("UTF-8").length > LARGO_CLAVE || valor.getBytes("UTF-8").length > LARGO_VALOR)) return "no cabe";
            almacen.pon(a[0], valor);
            return "";
        }
        case "dame": return Objects.requireNonNullElse(almacen.dame(a[0]), "no esta");
        case "borra": return almacen.borra(a[0]) ? "si" : "no";
        case "rango": {
            var r = almacen.rango(a[0], a[1]);
            return r.isEmpty() ? "ninguna" : r.stream().map(p -> p.clave() + " " + p.valor()).collect(Collectors.joining("\n"));
        }
        case "datos": return almacen.datos();
    }
    semilla = Long.parseLong(a[0]);
    int n = Integer.parseInt(a[1]);
    return switch (orden) {
        case "cache" -> pruebaCache(n);
        case "compara" -> compara(n);
        case "azar" -> pruebaAzar(n);
        default -> mide(n);
    };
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
