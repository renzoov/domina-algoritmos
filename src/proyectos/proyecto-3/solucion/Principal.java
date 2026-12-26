// Buscador con autocompletado y corrector: solución.
import java.text.Normalizer;

// @parte normaliza
List<String> palabras(String texto) {
    String limpio = Normalizer.normalize(texto.toLowerCase(), Normalizer.Form.NFD).replaceAll("\\p{Mn}", ""); // á se separa en a y su tilde, y la tilde se va
    return Arrays.stream(limpio.split("[^a-z0-9]+")).filter(p -> !p.isEmpty()).toList();
}
// @fin

// @parte indice
Map<String, Map<Integer, Integer>> donde = new HashMap<>(); // palabra -> documento -> veces
int documentos = 0;

void agrega(int numero, String texto) {
    documentos++;
    for (String p : palabras(texto)) donde.computeIfAbsent(p, k -> new HashMap<>()).merge(numero, 1, Integer::sum);
}

List<Integer> conTodas(String consulta) {
    var listas = new ArrayList<Map<Integer, Integer>>();
    for (String p : palabras(consulta)) listas.add(donde.getOrDefault(p, Map.of()));
    if (listas.isEmpty()) return List.of();
    listas.sort(Comparator.comparingInt(Map::size)); // empieza por la palabra más rara
    return listas.getFirst().keySet().stream().filter(d -> listas.stream().allMatch(otra -> otra.containsKey(d))).sorted().toList();
}
// @fin

// @parte busca
record Hallado(int documento, long puntos) {}

List<Hallado> busca(String consulta) {
    var sale = new ArrayList<Hallado>();
    for (int d : conTodas(consulta)) {
        double total = 0;
        for (String p : palabras(consulta)) {
            double veces = donde.get(p).get(d), rareza = Math.log(1 + (double) documentos / donde.get(p).size());
            total += veces / (veces + 1) * rareza; // repetir ayuda, pero cada vez menos
        }
        sale.add(new Hallado(d, (long) Math.floor(total * 1000 + 0.5)));
    }
    sale.sort(Comparator.comparingLong(Hallado::puntos).reversed().thenComparingInt(Hallado::documento));
    return sale;
}
// @fin

// @parte trie
class Nodo {
    Map<Character, Nodo> hijos = new TreeMap<>();
    int veces = 0; // cuántas veces acaba aquí una palabra
}

Nodo raiz = new Nodo();

void agregaAlTrie(String palabra) {
    Nodo n = raiz;
    for (char c : palabra.toCharArray()) n = n.hijos.computeIfAbsent(c, k -> new Nodo());
    n.veces++;
}

void recorre(Nodo n, String palabra, Map<String, Integer> halladas) {
    if (n.veces > 0) halladas.put(palabra, n.veces);
    n.hijos.forEach((c, hijo) -> recorre(hijo, palabra + c, halladas));
}

List<String> completa(String prefijo, int cuantas) {
    Nodo n = raiz;
    for (char c : prefijo.toCharArray()) if ((n = n.hijos.get(c)) == null) return List.of();
    var halladas = new TreeMap<String, Integer>();
    recorre(n, prefijo, halladas);
    return halladas.keySet().stream().sorted(Comparator.comparing((String p) -> -halladas.get(p)).thenComparing(p -> p)).limit(cuantas).toList();
}
// @fin

// @parte distancia
/** La fila de la tabla al añadir la letra c a la otra palabra */
int[] siguienteFila(int[] fila, String a, char c) {
    var nueva = new int[fila.length];
    nueva[0] = fila[0] + 1;
    for (int j = 1; j <= a.length(); j++)
        nueva[j] = Math.min(Math.min(nueva[j - 1], fila[j]) + 1, fila[j - 1] + (a.charAt(j - 1) == c ? 0 : 1));
    return nueva;
}

int distancia(String a, String b) {
    int[] fila = IntStream.rangeClosed(0, a.length()).toArray();
    for (char c : b.toCharArray()) fila = siguienteFila(fila, a, c);
    return fila[a.length()];
}

int TOPE = 2, lejos, usada;
String mejor;

void baja(Nodo n, String escrita, int[] fila, String palabra) {
    int d = fila[fila.length - 1];
    // más cerca, más usada; el trie va en orden, así que en los empates gana la primera del alfabeto
    if (n.veces > 0 && d <= TOPE && (d < lejos || d == lejos && n.veces > usada)) {
        lejos = d;
        usada = n.veces;
        mejor = escrita;
    }
    if (Arrays.stream(fila).min().getAsInt() > TOPE) return; // ya se ha pasado: esta rama no sirve
    n.hijos.forEach((c, hijo) -> baja(hijo, escrita + c, siguienteFila(fila, palabra, c), palabra));
}

String corrige(String palabra) {
    lejos = TOPE + 1;
    mejor = "nada";
    baja(raiz, "", IntStream.rangeClosed(0, palabra.length()).toArray(), palabra);
    return mejor;
}
// @fin

// @parte bloom
class Bloom {
    boolean[] bits = new boolean[1024];
    int cuantos = 3;

    int[] sitios(String palabra) {
        long a = 7, b = 11;
        for (char c : palabra.toCharArray()) {
            a = (a * 31 + c) % 1000003;
            b = (b * 131 + c) % 999983;
        }
        var sale = new int[cuantos];
        for (int i = 0; i < cuantos; i++) sale[i] = (int) ((a + i * b) % bits.length);
        return sale;
    }

    void agrega(String palabra) { for (int s : sitios(palabra)) bits[s] = true; }
    boolean quiza(String palabra) { return Arrays.stream(sitios(palabra)).allMatch(s -> bits[s]); }
}
// @fin

// @parte mide
String mide(int n) {
    String[] silabas = "ca sa pe rro ga to lu na ma re mon te rio so la".split(" ");
    long s = 2026;
    var textos = new ArrayList<String>();
    for (int i = 0; i < n; i++) {
        var texto = new StringBuilder();
        for (int k = 0; k < 60; k++) { // 20 palabras de 3 sílabas
            s = s * 48271 % 2147483647;
            texto.append(silabas[(int) (s % silabas.length)]).append(k % 3 == 2 ? " " : "");
        }
        textos.add(texto.toString());
    }
    donde.clear();
    documentos = 0;
    long t = System.nanoTime();
    for (int i = 0; i < n; i++) agrega(i, textos.get(i));
    long prepara = System.nanoTime() - t;
    List<Integer> con = List.of(), sin = new ArrayList<>();
    t = System.nanoTime();
    for (int vez = 0; vez < 100; vez++) con = conTodas("casape rrogato");
    long conIndice = (System.nanoTime() - t) / 100;
    t = System.nanoTime();
    for (int i = 0; i < n; i++) if (Arrays.asList(textos.get(i).split(" ")).containsAll(List.of("casape", "rrogato"))) sin.add(i);
    long sinIndice = System.nanoTime() - t;
    return con.size() + " encontrados, " + (con.equals(sin) ? "igual" : "DISTINTO") + " sin indice\npreparar " + prepara / 1000000
        + " ms\nbuscar con indice " + conIndice / 1000 + " us, sin indice " + sinIndice / 1000 + " us";
}
// @fin

Bloom bloom = new Bloom();

String ordenDoc(String[] a) {
    String texto = String.join(" ", Arrays.copyOfRange(a, 1, a.length));
    agrega(Integer.parseInt(a[0]), texto);
    for (String p : palabras(texto)) {
        agregaAlTrie(p);
        bloom.agrega(p);
    }
    return "";
}
String une(Stream<?> xs, String con) {
    String sale = xs.map(String::valueOf).collect(Collectors.joining(con));
    return sale.isEmpty() ? "nada" : sale;
}

String haz(String orden, String[] a) {
    String todo = String.join(" ", a);
    return switch (orden) {
        case "normaliza" -> String.join(" ", palabras(todo));
        case "doc" -> ordenDoc(a);
        case "con" -> une(conTodas(todo).stream(), " ");
        case "busca" -> une(busca(todo).stream().map(h -> h.documento() + " " + h.puntos()), "\n");
        case "completa" -> une(completa(a[0], 5).stream(), " ");
        case "distancia" -> "" + distancia(a[0], a[1]);
        case "corrige" -> corrige(a[0]);
        case "quiza" -> bloom.quiza(a[0]) ? "quiza" : "no";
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
