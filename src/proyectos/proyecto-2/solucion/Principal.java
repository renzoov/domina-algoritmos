// Visualizador de ordenamientos: solución.

// @parte dibuja
String dibuja(int[] xs) {
    int mayor = Arrays.stream(xs).max().getAsInt(), ancho = ("" + mayor).length();
    var filas = new ArrayList<String>();
    for (int alto = mayor; alto >= 0; alto--) { // de arriba abajo; la fila 0 lleva los números
        var fila = new StringBuilder();
        for (int x : xs) fila.append(("%" + ancho + "s ").formatted(alto == 0 ? "" + x : x >= alto ? "#" : ""));
        filas.add(fila.toString().stripTrailing());
    }
    return String.join("\n", filas);
}
// @fin

// @parte registro
/** Un arreglo que apunta todo lo que le hacen */
class Registro {
    int[] xs;
    List<String> pasos = new ArrayList<>();
    int comparaciones = 0, cambios = 0;
    Registro(int[] xs) { this.xs = xs.clone(); }

    boolean menor(int i, int j) {
        comparaciones++;
        pasos.add("compara " + i + " " + j);
        return xs[i] < xs[j];
    }

    void cambia(int i, int j) {
        cambios++;
        pasos.add("cambia " + i + " " + j);
        int x = xs[i];
        xs[i] = xs[j];
        xs[j] = x;
    }

    void pon(int i, int x) {
        cambios++;
        pasos.add("pon " + i + " " + x);
        xs[i] = x;
    }

    String totales() { return "comparaciones " + comparaciones + " cambios " + cambios; }
}
// @fin

// @parte sencillos
void burbuja(Registro r) {
    boolean hubo = true;
    for (int fin = r.xs.length - 1; fin > 0 && hubo; fin--) { // una pasada sin cambios: ya está
        hubo = false;
        for (int i = 0; i < fin; i++)
            if (r.menor(i + 1, i)) {
                r.cambia(i, i + 1);
                hubo = true;
            }
    }
}

void seleccion(Registro r) {
    for (int i = 0; i < r.xs.length - 1; i++) {
        int m = i;
        for (int j = i + 1; j < r.xs.length; j++) if (r.menor(j, m)) m = j;
        if (m != i) r.cambia(i, m);
    }
}

void insercion(Registro r, int salto) {
    for (int i = salto; i < r.xs.length; i++)
        for (int j = i; j >= salto && r.menor(j, j - salto); j -= salto) r.cambia(j - salto, j);
}

void shell(Registro r) {
    for (int salto = r.xs.length / 2; salto > 0; salto /= 2) insercion(r, salto);
}
// @fin

// @parte rapidos
void mezcla(Registro r, int a, int b) {
    if (b - a < 2) return;
    int m = (a + b) / 2, i = a, j = m, k = a;
    mezcla(r, a, m);
    mezcla(r, m, b);
    var sale = new ArrayList<Integer>();
    while (i < m && j < b) sale.add(r.menor(j, i) ? r.xs[j++] : r.xs[i++]); // si empatan, el de la izquierda: estable
    while (i < m) sale.add(r.xs[i++]);
    while (j < b) sale.add(r.xs[j++]);
    for (int x : sale) r.pon(k++, x);
}

void rapido(Registro r, int a, int b) {
    if (a >= b) return;
    r.cambia((a + b) / 2, b); // el pivote, al final
    int frontera = a;
    for (int i = a; i < b; i++)
        if (r.menor(i, b)) {
            if (i != frontera) r.cambia(i, frontera);
            frontera++;
        }
    r.cambia(frontera, b);
    rapido(r, a, frontera - 1);
    rapido(r, frontera + 1, b);
}

void baja(Registro r, int i, int n) {
    while (2 * i + 1 < n) {
        int h = 2 * i + 1;
        if (h + 1 < n && r.menor(h, h + 1)) h++; // el hijo mayor
        if (!r.menor(i, h)) return;
        r.cambia(i, h);
        i = h;
    }
}

void monticulo(Registro r) {
    int n = r.xs.length;
    for (int i = n / 2 - 1; i >= 0; i--) baja(r, i, n);
    for (int fin = n - 1; fin > 0; fin--) {
        r.cambia(0, fin);
        baja(r, 0, fin);
    }
}
// @fin

List<String> SIETE = List.of("burbuja", "seleccion", "insercion", "shell", "mezcla", "rapido", "monticulo");

// @parte ordena
Registro ordena(String nombre, int[] xs) {
    var r = new Registro(xs);
    switch (nombre) {
        case "burbuja" -> burbuja(r);
        case "seleccion" -> seleccion(r);
        case "insercion" -> insercion(r, 1);
        case "shell" -> shell(r);
        case "mezcla" -> mezcla(r, 0, xs.length);
        case "rapido" -> rapido(r, 0, xs.length - 1);
        default -> monticulo(r);
    }
    return r;
}

String ordenOrdena(String[] a) {
    int[] xs = numeros(a, 1);
    var r = ordena(a[0], xs);
    var sale = new ArrayList<>(List.of("datos " + une(xs)));
    sale.addAll(r.pasos);
    sale.add("final " + une(r.xs));
    sale.add(r.totales());
    return String.join("\n", sale);
}
// @fin

// @parte datos
int[] datos(String tipo, long semilla, int n) {
    long[] s = {semilla};
    IntUnaryOperator azar = tope -> (int) ((s[0] = s[0] * 48271 % 2147483647) % tope);
    var xs = new int[n];
    for (int i = 0; i < n; i++)
        xs[i] = switch (tipo) {
            case "azar" -> azar.applyAsInt(n) + 1;
            case "iguales" -> azar.applyAsInt(3) + 1;
            case "reves" -> n - i;
            default -> i + 1;
        };
    if (tipo.equals("casi"))
        for (int vez = 0; vez <= n / 20; vez++) { // casi ordenados: unos pocos vecinos cambiados
            int i = azar.applyAsInt(n - 1), x = xs[i];
            xs[i] = xs[i + 1];
            xs[i + 1] = x;
        }
    return xs;
}

String compara(String tipo, long s, int n) {
    int[] xs = datos(tipo, s, n);
    return SIETE.stream().map(x -> x + " " + ordena(x, xs).totales()).collect(Collectors.joining("\n"));
}
// @fin

int[] numeros(String[] a, int desde) { return Arrays.stream(a).skip(desde).mapToInt(Integer::parseInt).toArray(); }
String une(int[] xs) { return Arrays.stream(xs).mapToObj(String::valueOf).collect(Collectors.joining(" ")); }

String haz(String orden, String[] a) {
    return switch (orden) {
        case "dibuja" -> dibuja(numeros(a, 0));
        case "ordena" -> ordenOrdena(a);
        case "cuenta" -> ordena(a[0], numeros(a, 1)).totales();
        case "datos" -> une(datos(a[0], Long.parseLong(a[1]), Integer.parseInt(a[2])));
        default -> compara(a[0], Long.parseLong(a[1]), Integer.parseInt(a[2]));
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
