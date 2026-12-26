// Rutas en el mapa de tu ciudad: solución.
import java.util.regex.Pattern;

record Punto(double lat, double lon) {}
record Calle(String nombre, List<Long> ids, boolean unSentido) {}

// @parte metros
/** Metros en línea recta sobre la esfera entre dos puntos */
double metros(Punto a, Punto b) {
    double la1 = Math.toRadians(a.lat()), la2 = Math.toRadians(b.lat()), lon = Math.toRadians(b.lon() - a.lon());
    double h = Math.pow(Math.sin((la2 - la1) / 2), 2) + Math.cos(la1) * Math.cos(la2) * Math.pow(Math.sin(lon / 2), 2);
    return 2 * 6371000 * Math.asin(Math.sqrt(h));
}
// @fin

// @parte carga
Set<String> PARA_COCHES = Set.of("motorway", "trunk", "primary", "secondary", "tertiary", "unclassified", "residential", "living_street", "service");

String dato(String linea, String nombre) {
    var m = Pattern.compile("\\b" + nombre + "=\"([^\"]*)\"").matcher(linea);
    m.find();
    return m.group(1);
}

Mapa leeOsm(List<String> lineas) {
    var puntos = new HashMap<Long, Punto>();
    var calles = new ArrayList<Calle>();
    List<Long> ids = new ArrayList<>();
    Map<String, String> marcas = new HashMap<>();
    for (String cruda : lineas) {
        String linea = cruda.strip();
        if (linea.startsWith("<node ")) puntos.put(Long.parseLong(dato(linea, "id")), new Punto(Double.parseDouble(dato(linea, "lat")), Double.parseDouble(dato(linea, "lon"))));
        else if (linea.startsWith("<way ")) { // empieza otra: se olvida la anterior
            ids = new ArrayList<>();
            marcas = new HashMap<>();
        } else if (linea.startsWith("<nd ")) ids.add(Long.parseLong(dato(linea, "ref")));
        else if (linea.startsWith("<tag ")) marcas.put(dato(linea, "k"), dato(linea, "v"));
        else if (linea.startsWith("</way>") && PARA_COCHES.contains(marcas.getOrDefault("highway", "").replaceAll("_link$", "")))
            calles.add(new Calle(marcas.getOrDefault("name", "sin nombre"), ids, "yes".equals(marcas.get("oneway"))));
    }
    return new Mapa(puntos, calles);
}
// @fin

// @parte grafo
record Tramo(long a, int m, String calle) {}

class Mapa {
    Map<Long, List<Tramo>> tramos = new HashMap<>(); // cruce -> a dónde se llega
    Map<Long, Punto> puntos = new HashMap<>();
    List<Calle> calles;

    Mapa(Map<Long, Punto> todos, List<Calle> calles) {
        this.calles = calles;
        for (Calle c : calles)
            for (int k = 1; k < c.ids().size(); k++) {
                long a = c.ids().get(k - 1), b = c.ids().get(k);
                int m = (int) Math.ceil(metros(todos.get(a), todos.get(b)));
                salen(a).add(new Tramo(b, m, c.nombre()));
                if (!c.unSentido()) salen(b).add(new Tramo(a, m, c.nombre()));
                else salen(b); // aunque no salga nadie, el cruce existe
            }
        for (long i : tramos.keySet()) puntos.put(i, todos.get(i)); // los que no son de una calle, fuera
    }

    List<Tramo> salen(long i) { return tramos.computeIfAbsent(i, k -> new ArrayList<>()); }

    long cerca(Punto p) { return Collections.min(puntos.keySet(), Comparator.comparingDouble(i -> metros(p, puntos.get(i)))); }
}
// @fin

// @parte dijkstra
record Ruta(int metros, int mira, List<Long> camino, List<String> calles) {}
record Turno(int prioridad, long cruce) {}
record Paso(long desde, String calle) {}

/** El camino más corto de a hasta b. Con falta = 0 es Dijkstra; con los metros en línea recta, A* */
Ruta busca(Mapa mapa, long a, long b, LongToIntFunction falta) {
    var llevo = new HashMap<>(Map.of(a, 0));
    var viene = new HashMap<Long, Paso>();
    var listos = new HashSet<Long>();
    var cola = new PriorityQueue<Turno>(Comparator.comparingInt(Turno::prioridad).thenComparingLong(Turno::cruce));
    cola.add(new Turno(falta.applyAsInt(a), a));
    while (!cola.isEmpty()) {
        long i = cola.remove().cruce();
        if (!listos.add(i)) continue; // una copia vieja, con más metros
        if (i == b) break;
        for (Tramo t : mapa.tramos.get(i)) {
            int total = llevo.get(i) + t.m();
            if (total < llevo.getOrDefault(t.a(), Integer.MAX_VALUE)) {
                llevo.put(t.a(), total);
                viene.put(t.a(), new Paso(i, t.calle()));
                cola.add(new Turno(total + falta.applyAsInt(t.a()), t.a()));
            }
        }
    }
    if (!listos.contains(b)) return null;
    var camino = new LinkedList<>(List.of(b));
    var calles = new LinkedList<String>();
    for (long i = b; i != a; ) { // de vuelta, siguiendo de dónde se vino
        Paso p = viene.get(i);
        i = p.desde();
        camino.addFirst(i);
        if (!p.calle().equals(calles.peekFirst())) calles.addFirst(p.calle());
    }
    return new Ruta(llevo.get(b), listos.size(), camino, calles);
}
// @fin

// @parte a
Ruta rapida(Mapa mapa, long a, long b) {
    Punto meta = mapa.puntos.get(b);
    return busca(mapa, a, b, i -> (int) Math.floor(metros(mapa.puntos.get(i), meta)));
}
// @fin

// @parte compara
long s;
int azar(int tope) { return (int) ((s = s * 48271 % 2147483647) % tope); }

/** n por n cruces. Faltan una de cada diez calles y cada cruce está un poco movido */
Mapa ciudad(int n) {
    var puntos = new HashMap<Long, Punto>();
    var calles = new ArrayList<Calle>();
    for (int i = 0; i < n * n; i++) puntos.put((long) i, new Punto(i / n * 0.001 + azar(400) / 1e6, i % n * 0.001 + azar(400) / 1e6));
    for (long i = 0; i < n * n; i++) {
        if (i % n < n - 1 && azar(10) > 0) calles.add(new Calle("fila", List.of(i, i + 1), false));
        if (i < n * n - n && azar(10) > 0) calles.add(new Calle("columna", List.of(i, i + n), false));
    }
    return new Mapa(puntos, calles);
}

String compara(long semilla, int n, boolean conTiempos) {
    s = semilla;
    var mapa = ciudad(n);
    var pares = new ArrayList<long[]>();
    for (int k = 0; k < 50; k++) {
        long a = azar(n * n), b = azar(n * n);
        if (mapa.tramos.containsKey(a) && mapa.tramos.containsKey(b)) pares.add(new long[] {a, b});
    }
    long t0 = System.nanoTime();
    var d = pares.stream().map(p -> busca(mapa, p[0], p[1], i -> 0)).toList();
    long t1 = System.nanoTime();
    var r = pares.stream().map(p -> rapida(mapa, p[0], p[1])).toList();
    long t2 = System.nanoTime();
    boolean iguales = true;
    for (int k = 0; k < d.size(); k++) iguales &= d.get(k) == null ? r.get(k) == null : r.get(k) != null && d.get(k).metros() == r.get(k).metros();
    String sale = "dijkstra mira " + media(d) + ", a* mira " + media(r) + ", " + (iguales ? "mismos metros" : "DISTINTO");
    return conTiempos ? sale + "\ndijkstra %.2f ms, a* %.2f ms por ruta".formatted((t1 - t0) / 1e6 / pares.size(), (t2 - t1) / 1e6 / pares.size()) : sale;
}

long media(List<Ruta> rutas) { return (long) rutas.stream().filter(Objects::nonNull).mapToInt(Ruta::mira).average().orElse(0); }
// @fin

// @parte svg
String svg(Mapa mapa, long a, long b) {
    Ruta ruta = busca(mapa, a, b, i -> 0);
    var lats = mapa.puntos.values().stream().mapToDouble(Punto::lat).summaryStatistics();
    var lons = mapa.puntos.values().stream().mapToDouble(Punto::lon).summaryStatistics();
    double encoge = Math.cos(Math.toRadians(lats.getAverage())); // un grado de longitud mide menos lejos del ecuador
    double escala = 560 / Math.max((lons.getMax() - lons.getMin()) * encoge, lats.getMax() - lats.getMin());
    interface Linea { String de(List<Long> ids, String color, int ancho); }
    Linea linea = (ids, color, ancho) -> "<polyline points=\"" + ids.stream().map(mapa.puntos::get)
        .map(p -> Math.round(20 + (p.lon() - lons.getMin()) * encoge * escala) + "," + Math.round(20 + (lats.getMax() - p.lat()) * escala)).collect(Collectors.joining(" "))
        + "\" fill=\"none\" stroke=\"" + color + "\" stroke-width=\"" + ancho + "\"/>";
    var sale = new ArrayList<>(List.of("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 600\" style=\"background:#0b090f\">"));
    for (Calle c : mapa.calles) sale.add(linea.de(c.ids(), "#8a83a0", 3));
    if (ruta != null) sale.add(linea.de(ruta.camino(), "#b6ff00", 7));
    sale.add("</svg>");
    return String.join("\n", sale);
}
// @fin

Mapa mapa;

String cuenta(Ruta r) {
    return r == null ? "no hay ruta" : r.metros() + " m, mira " + r.mira() + "\n" + r.camino().stream().map(String::valueOf).collect(Collectors.joining(" ")) + "\n" + String.join(", ", r.calles());
}
String vecinos(long a) {
    String sale = mapa.tramos.get(a).stream().sorted(Comparator.comparingLong(Tramo::a)).map(t -> t.a() + " " + t.m() + " m " + t.calle()).collect(Collectors.joining("\n"));
    return sale.isEmpty() ? "ninguno" : sale;
}
String cerca(Punto p) {
    long i = mapa.cerca(p);
    return i + " a " + (int) Math.ceil(metros(p, mapa.puntos.get(i))) + " m";
}

String haz(String orden, String[] a) throws IOException {
    LongUnaryOperator n = k -> Long.parseLong(a[(int) k]);
    return switch (orden) {
        case "carga" -> {
            mapa = leeOsm(Files.readAllLines(Path.of(a[0])));
            yield mapa.calles.size() + " calles";
        }
        case "metros" -> "" + (int) Math.ceil(metros(mapa.puntos.get(n.applyAsLong(0)), mapa.puntos.get(n.applyAsLong(1))));
        case "vecinos" -> vecinos(n.applyAsLong(0));
        case "estado" -> mapa.tramos.size() + " cruces, " + mapa.tramos.values().stream().mapToInt(List::size).sum() + " tramos";
        case "cerca" -> cerca(new Punto(Double.parseDouble(a[0]), Double.parseDouble(a[1])));
        case "ruta" -> cuenta(busca(mapa, n.applyAsLong(0), n.applyAsLong(1), i -> 0));
        case "rapida" -> cuenta(rapida(mapa, n.applyAsLong(0), n.applyAsLong(1)));
        case "svg" -> svg(mapa, n.applyAsLong(0), n.applyAsLong(1));
        default -> compara(n.applyAsLong(0), Integer.parseInt(a[1]), orden.equals("mide"));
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
