// Tu propia librería de estructuras: solución.

// @parte arreglo
class Arreglo {
    Object[] casillas = new Object[4]; // la memoria reservada
    int n = 0;                         // las que se usan

    void agrega(Object x) {
        if (n == casillas.length) {
            var nuevas = new Object[2 * n];
            for (int i = 0; i < n; i++) nuevas[i] = casillas[i];
            casillas = nuevas;
        }
        casillas[n++] = x;
    }

    Object lee(int i) {
        if (i < 0 || i >= n) throw new IndexOutOfBoundsException(i);
        return casillas[i];
    }

    Object quita() {
        Object x = lee(n - 1);
        casillas[--n] = null; // que nadie siga sujetando ese dato
        return x;
    }
}
// @fin

// @parte lista
class Nodo {
    String dato;
    Nodo antes = this, despues = this;
    Nodo(String dato) { this.dato = dato; }
}

class Lista {
    Nodo guardia = new Nodo(null); // un nodo sin dato: une el final con el principio

    void entre(Nodo a, String dato, Nodo b) {
        var n = new Nodo(dato);
        n.antes = a;
        n.despues = b;
        a.despues = b.antes = n;
    }
    void alInicio(String dato) { entre(guardia, dato, guardia.despues); }
    void alFinal(String dato) { entre(guardia.antes, dato, guardia); }

    boolean quita(String dato) {
        Nodo n = guardia.despues;
        while (n != guardia && !n.dato.equals(dato)) n = n.despues;
        if (n == guardia) return false;
        n.antes.despues = n.despues;
        n.despues.antes = n.antes;
        return true;
    }

    List<String> datos(boolean alReves) {
        var sale = new ArrayList<String>();
        for (Nodo n = alReves ? guardia.antes : guardia.despues; n != guardia; n = alReves ? n.antes : n.despues) sale.add(n.dato);
        return sale;
    }
}
// @fin

// @parte tabla
class Tabla {
    static class Par {
        String llave, valor;
        Par(String llave, String valor) { this.llave = llave; this.valor = valor; }
    }
    List<List<Par>> cubetas = vacias(8);
    int n = 0;

    static List<List<Par>> vacias(int cuantas) {
        var sale = new ArrayList<List<Par>>();
        for (int i = 0; i < cuantas; i++) sale.add(new ArrayList<>(2));
        return sale;
    }

    List<Par> cubeta(String llave) {
        long h = 0;
        for (char c : llave.toCharArray()) h = (h * 31 + c) % 4294967296L;
        return cubetas.get((int) (h % cubetas.size()));
    }

    Par busca(String llave) {
        for (Par p : cubeta(llave)) if (p.llave.equals(llave)) return p;
        return null;
    }

    boolean pon(String llave, String valor) {
        Par p = busca(llave);
        if (p != null) {
            p.valor = valor;
            return false;
        }
        cubeta(llave).add(new Par(llave, valor));
        if (++n > 0.75 * cubetas.size()) crece();
        return true;
    }

    void crece() {
        var viejas = cubetas;
        cubetas = vacias(2 * viejas.size());
        for (var cubeta : viejas) for (Par p : cubeta) cubeta(p.llave).add(p); // cada llave cambia de sitio
    }

    String lee(String llave) {
        Par p = busca(llave);
        return p == null ? null : p.valor;
    }

    boolean borra(String llave) {
        Par p = busca(llave);
        if (p == null) return false;
        var cubeta = cubeta(llave);
        cubeta.set(cubeta.indexOf(p), cubeta.getLast()); // el último ocupa su lugar
        cubeta.removeLast();
        n--;
        return true;
    }
}
// @fin

// @parte monticulo
class Monticulo {
    List<Integer> xs = new ArrayList<>();

    void mete(int x) {
        xs.add(x);
        int i = xs.size() - 1;
        while (i > 0 && xs.get(i) < xs.get((i - 1) / 2)) { // sube mientras gane a su padre
            Collections.swap(xs, i, (i - 1) / 2);
            i = (i - 1) / 2;
        }
    }

    int saca() {
        int menor = xs.getFirst(), ultimo = xs.removeLast();
        if (xs.isEmpty()) return menor;
        xs.set(0, ultimo);
        for (int i = 0; ; ) { // baja por el hijo menor
            int m = i;
            for (int h = 2 * i + 1; h <= 2 * i + 2; h++) if (h < xs.size() && xs.get(h) < xs.get(m)) m = h;
            if (m == i) return menor;
            Collections.swap(xs, i, m);
            i = m;
        }
    }
}
// @fin

// @parte arbol
class Hoja {
    int x, alto = 1;
    Hoja izq, der;
    Hoja(int x) { this.x = x; }
}

int alto(Hoja n) { return n == null ? 0 : n.alto; }

Hoja mideAlto(Hoja n) {
    n.alto = 1 + Math.max(alto(n.izq), alto(n.der));
    return n;
}

Hoja giraDerecha(Hoja n) {
    Hoja s = n.izq;
    n.izq = s.der;
    s.der = mideAlto(n);
    return mideAlto(s);
}

Hoja giraIzquierda(Hoja n) {
    Hoja s = n.der;
    n.der = s.izq;
    s.izq = mideAlto(n);
    return mideAlto(s);
}

Hoja mete(Hoja n, int x) {
    if (n == null) return new Hoja(x);
    if (x < n.x) n.izq = mete(n.izq, x);
    else if (x > n.x) n.der = mete(n.der, x);
    mideAlto(n);
    if (alto(n.izq) - alto(n.der) > 1) {
        if (alto(n.izq.der) > alto(n.izq.izq)) n.izq = giraIzquierda(n.izq); // en zigzag: primero se endereza
        return giraDerecha(n);
    }
    if (alto(n.der) - alto(n.izq) > 1) {
        if (alto(n.der.izq) > alto(n.der.der)) n.der = giraDerecha(n.der);
        return giraIzquierda(n);
    }
    return n;
}

boolean esta(Hoja n, int x) {
    while (n != null && n.x != x) n = x < n.x ? n.izq : n.der;
    return n != null;
}

void enOrden(Hoja n, List<Integer> sale) {
    if (n == null) return;
    enOrden(n.izq, sale);
    sale.add(n.x);
    enOrden(n.der, sale);
}
// @fin

// @parte azar
String azar(long s, int n) {
    var tabla = new Tabla();
    var monticulo = new Monticulo();
    Hoja raiz = null;
    var suya = new HashMap<String, String>();
    var suyo = new PriorityQueue<Integer>();
    var conjunto = new TreeSet<Integer>();
    for (int paso = 0; paso < n; paso++) {
        s = s * 48271 % 2147483647;
        int que = (int) (s % 5), x = (int) (s / 5 % 100); // pocas llaves: se repiten y se borran
        String k = "" + x;
        if (que < 2) {
            tabla.pon(k, "" + paso);
            suya.put(k, "" + paso);
            raiz = mete(raiz, x);
            conjunto.add(x);
        } else if (que == 2) {
            if (tabla.borra(k) != (suya.remove(k) != null)) return "la tabla falla al borrar en el paso " + paso;
        } else if (que == 3 || suyo.isEmpty()) {
            monticulo.mete(x);
            suyo.add(x);
        } else if (monticulo.saca() != suyo.remove()) return "el monticulo falla en el paso " + paso;
        if (!Objects.equals(tabla.lee(k), suya.get(k)) || tabla.n != suya.size()) return "la tabla falla en el paso " + paso;
        if (esta(raiz, x) != conjunto.contains(x)) return "el arbol falla en el paso " + paso;
    }
    var mio = new ArrayList<Integer>();
    enOrden(raiz, mio);
    return mio.equals(new ArrayList<>(conjunto)) ? "bien" : "el arbol no esta en orden";
}
// @fin

// @parte mide
long cronometra(Runnable hace) {
    long mejor = Long.MAX_VALUE;
    for (int vez = 0; vez < 3; vez++) { // el mejor de tres: menos ruido
        long t = System.nanoTime();
        hace.run();
        mejor = Math.min(mejor, System.nanoTime() - t);
    }
    return Math.round(mejor / 1e6);
}

String mide(int n) {
    long mia = cronometra(() -> { var t = new Tabla(); for (int i = 0; i < n; i++) t.pon("" + i, "x"); });
    long suya = cronometra(() -> { var t = new HashMap<String, String>(); for (int i = 0; i < n; i++) t.put("" + i, "x"); });
    long mio = cronometra(() -> { var m = new Monticulo(); for (long i = 0; i < n; i++) m.mete((int) (i * 48271 % 65537)); while (!m.xs.isEmpty()) m.saca(); });
    long suyo = cronometra(() -> { var m = new PriorityQueue<Integer>(); for (long i = 0; i < n; i++) m.add((int) (i * 48271 % 65537)); while (!m.isEmpty()) m.remove(); });
    return "tabla: la mia " + mia + " ms, la del lenguaje " + suya + " ms\nmonticulo: el mio " + mio + " ms, el del lenguaje " + suyo + " ms";
}
// @fin

Arreglo arreglo = new Arreglo();
Lista lista = new Lista();
Tabla tabla = new Tabla();
Monticulo monticulo = new Monticulo();
Hoja arbol;

String si(boolean x) { return x ? "si" : "no"; }
String une(List<?> xs, String nada) { return xs.isEmpty() ? nada : xs.stream().map(String::valueOf).collect(Collectors.joining(" ")); }

String ordenArreglo(String[] a) {
    switch (a[0]) {
        case "agrega":
            for (int i = 1; i < a.length; i++) arreglo.agrega(a[i]);
            return "tamano " + arreglo.n + " capacidad " + arreglo.casillas.length;
        case "muestra": return une(Arrays.asList(arreglo.casillas).subList(0, arreglo.n), "vacio");
        case "lee": try { return "" + arreglo.lee(Integer.parseInt(a[1])); } catch (IndexOutOfBoundsException e) { return "fuera"; }
        default: return arreglo.n == 0 ? "vacio" : "" + arreglo.quita();
    }
}

String ordenLista(String[] a) {
    switch (a[0]) {
        case "inicio": lista.alInicio(a[1]); return "";
        case "final": lista.alFinal(a[1]); return "";
        case "quita": return si(lista.quita(a[1]));
        default: return une(lista.datos(a[0].equals("reves")), "vacia");
    }
}

String ordenTabla(String[] a) {
    return switch (a[0]) {
        case "pon" -> tabla.pon(a[1], a[2]) ? "nueva" : "cambiada";
        case "lee" -> Objects.requireNonNullElse(tabla.lee(a[1]), "no esta");
        case "borra" -> si(tabla.borra(a[1]));
        default -> tabla.n + " de " + tabla.cubetas.size();
    };
}

String ordenMonticulo(String[] a) {
    if (a[0].equals("mete")) {
        for (int i = 1; i < a.length; i++) monticulo.mete(Integer.parseInt(a[i]));
        return "";
    }
    if (monticulo.xs.isEmpty()) return "vacio";
    return a[0].equals("muestra") ? une(monticulo.xs, "") : "" + (a[0].equals("mira") ? monticulo.xs.getFirst() : monticulo.saca());
}

String ordenArbol(String[] a) {
    if (a[0].equals("mete")) {
        for (int i = 1; i < a.length; i++) arbol = mete(arbol, Integer.parseInt(a[i]));
        return "";
    }
    if (a[0].equals("esta")) return si(esta(arbol, Integer.parseInt(a[1])));
    if (a[0].equals("altura")) return "" + alto(arbol);
    var sale = new ArrayList<Integer>();
    enOrden(arbol, sale);
    return une(sale, "");
}

String haz(String orden, String[] a) {
    return switch (orden) {
        case "arreglo" -> ordenArreglo(a);
        case "lista" -> ordenLista(a);
        case "tabla" -> ordenTabla(a);
        case "monticulo" -> ordenMonticulo(a);
        case "arbol" -> ordenArbol(a);
        case "azar" -> azar(Long.parseLong(a[0]), Integer.parseInt(a[1]));
        default -> mide(Integer.parseInt(a[0]));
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
