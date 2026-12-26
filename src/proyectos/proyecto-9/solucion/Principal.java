// Red social: solución.

// @parte red
/** Un grafo sin dirección para las amistades y otro dirigido para los seguimientos */
class Red {
    Map<String, Set<String>> de = new LinkedHashMap<>(), sigueA = new LinkedHashMap<>(); // persona -> conjunto de personas

    void persona(String a) {
        de.putIfAbsent(a, new TreeSet<>());
        sigueA.putIfAbsent(a, new TreeSet<>());
    }

    void amigos(String a, String b) {
        persona(a);
        persona(b);
        if (a.equals(b)) return; // nadie es amigo de sí mismo
        de.get(a).add(b);
        de.get(b).add(a);
    }

    boolean fuera(String a, String b) {
        de.get(b).remove(a);
        return de.get(a).remove(b);
    }

    void sigue(String a, String b) {
        persona(a);
        persona(b);
        if (!a.equals(b)) sigueA.get(a).add(b);
    }
}
// @fin

// @parte comunes
/** Recorre la lista corta y pregunta en la larga */
List<String> comunes(Red red, String a, String b) {
    var x = red.de.get(a);
    var y = red.de.get(b);
    var corta = x.size() <= y.size() ? x : y;
    var larga = corta == x ? y : x;
    return corta.stream().filter(larga::contains).toList(); // los TreeSet ya salen en orden
}
// @fin

// @parte grados
/** Las personas de a hasta b por el camino más corto, o nada */
List<String> camino(Red red, String a, String b) {
    var viene = new HashMap<String, String>();
    viene.put(a, null);
    var cola = new ArrayDeque<>(List.of(a));
    while (!cola.isEmpty() && !viene.containsKey(b)) {
        String x = cola.remove();
        for (String y : red.de.get(x))
            if (!viene.containsKey(y)) {
                viene.put(y, x);
                cola.add(y);
            }
    }
    var sale = new LinkedList<String>();
    if (viene.containsKey(b)) for (String x = b; x != null; x = viene.get(x)) sale.addFirst(x);
    return sale;
}

/** Cuántas personas hay a 0, 1, 2… pasos */
List<Integer> alcance(Red red, String a) {
    var vistas = new HashSet<>(Set.of(a));
    var sale = new ArrayList<Integer>();
    for (var ola = List.of(a); !ola.isEmpty(); ) {
        sale.add(ola.size());
        var otra = new ArrayList<String>();
        for (String x : ola) for (String y : red.de.get(x)) if (vistas.add(y)) otra.add(y);
        ola = otra;
    }
    return sale;
}
// @fin

record Punto(String quien, long puntos) {}
List<Punto> mejores(Stream<Punto> todos, int n) {
    return todos.sorted(Comparator.comparingLong(Punto::puntos).reversed().thenComparing(Punto::quien)).limit(n).toList();
}

// @parte sugiere
/** Amigos de mis amigos, por cuántas amistades tenemos en común */
List<Punto> sugiere(Red red, String a, int n) {
    var mias = red.de.get(a);
    var puntos = new HashMap<String, Integer>();
    for (String y : mias)
        for (String z : red.de.get(y))
            if (!z.equals(a) && !mias.contains(z)) puntos.merge(z, 1, Integer::sum);
    return mejores(puntos.entrySet().stream().map(e -> new Punto(e.getKey(), e.getValue())), n);
}
// @fin

// @parte grupos
String busca(Map<String, String> jefe, String a) {
    while (!jefe.get(a).equals(a)) {
        jefe.put(a, jefe.get(jefe.get(a)));
        a = jefe.get(a);
    }
    return a;
}

List<List<String>> grupos(Red red) {
    var jefe = new HashMap<String, String>();
    for (String a : red.de.keySet()) jefe.put(a, a);
    red.de.forEach((a, suyas) -> { for (String b : suyas) jefe.put(busca(jefe, a), busca(jefe, b)); });
    var juntos = new HashMap<String, List<String>>();
    for (String a : new TreeSet<>(red.de.keySet())) juntos.computeIfAbsent(busca(jefe, a), k -> new ArrayList<>()).add(a);
    return juntos.values().stream().sorted(Comparator.<List<String>>comparingInt(g -> -g.size()).thenComparing(g -> g.get(0))).toList();
}
// @fin

// @parte puentes
record Visita(String x, String padre, Iterator<String> quedan) {}

/** Un DFS con pila. bajo[x]: lo más arriba que se llega desde x sin volver por donde se vino */
List<String> puentes(Red red) {
    var entra = new HashMap<String, Integer>();
    var bajo = new HashMap<String, Integer>();
    var sale = new TreeSet<String>();
    for (String raiz : red.de.keySet()) {
        if (entra.containsKey(raiz)) continue;
        var pila = new ArrayDeque<>(List.of(new Visita(raiz, null, red.de.get(raiz).iterator())));
        bajo.put(raiz, entra.size());
        entra.put(raiz, entra.size());
        while (!pila.isEmpty()) {
            Visita v = pila.getLast();
            if (!v.quedan().hasNext()) {
                pila.removeLast();
                if (v.padre() == null) continue;
                bajo.merge(v.padre(), bajo.get(v.x()), Math::min);
                if (bajo.get(v.x()) > entra.get(v.padre())) // de x no se sube más allá: es la única unión
                    sale.add(v.padre().compareTo(v.x()) < 0 ? v.padre() + " " + v.x() : v.x() + " " + v.padre());
                continue;
            }
            String y = v.quedan().next();
            if (!entra.containsKey(y)) {
                bajo.put(y, entra.size());
                entra.put(y, entra.size());
                pila.addLast(new Visita(y, v.x(), red.de.get(y).iterator()));
            } else if (!y.equals(v.padre())) bajo.merge(v.x(), entra.get(y), Math::min);
        }
    }
    return List.copyOf(sale);
}
// @fin

// @parte influyentes
/** Cada persona reparte sus puntos entre las que sigue. Un poco se reparte entre todas */
Map<String, Double> pagerank(Red red, int vueltas, double salta) {
    int n = red.sigueA.size();
    Map<String, Double> puntos = new TreeMap<>();
    for (String a : red.sigueA.keySet()) puntos.put(a, 1.0 / n);
    for (int v = 0; v < vueltas; v++) {
        double sueltos = 0; // quien no sigue a nadie, reparte a todas
        for (var e : puntos.entrySet()) if (red.sigueA.get(e.getKey()).isEmpty()) sueltos += e.getValue();
        var nuevos = new TreeMap<String, Double>();
        for (String a : puntos.keySet()) nuevos.put(a, salta / n + (1 - salta) * sueltos / n);
        for (var e : puntos.entrySet()) {
            var suyas = red.sigueA.get(e.getKey());
            for (String b : suyas) nuevos.merge(b, (1 - salta) * e.getValue() / suyas.size(), Double::sum);
        }
        puntos = nuevos;
    }
    return puntos;
}

List<Punto> influyentes(Red red, int n) {
    return mejores(pagerank(red, 50, 0.15).entrySet().stream().map(e -> new Punto(e.getKey(), (long) (1000 * e.getValue() + 0.5))), n);
}
// @fin

long semilla;
int dado(int tope) { return (int) ((semilla = semilla * 48271 % 2147483647) % tope); }

// @parte azar
/** Todas con todas, probando a pasar por cada persona. Lento y difícil de hacer mal */
int[][] distancias(Red red, List<String> gente) {
    int n = gente.size();
    var d = new int[n][n];
    for (int a = 0; a < n; a++) for (int b = 0; b < n; b++) d[a][b] = a == b ? 0 : red.de.get(gente.get(a)).contains(gente.get(b)) ? 1 : 99;
    for (int k = 0; k < n; k++) for (int a = 0; a < n; a++) for (int b = 0; b < n; b++) d[a][b] = Math.min(d[a][b], d[a][k] + d[k][b]);
    return d;
}

/** ¿Hay más grupos si se rompe esta amistad? */
boolean parte(Red red, String a, String b) {
    int antes = grupos(red).size();
    red.fuera(a, b);
    int despues = grupos(red).size();
    red.amigos(a, b);
    return despues > antes;
}

String pruebaAzar(int n) {
    for (int vez = 0; vez < n; vez++) {
        var red = new Red();
        int cuantas = 2 + dado(8);
        var gente = new ArrayList<String>();
        for (int i = 0; i < cuantas; i++) gente.add("p" + i);
        gente.forEach(red::persona);
        for (int k = dado(2 * cuantas); k > 0; k--) red.amigos("p" + dado(cuantas), "p" + dado(cuantas));
        var d = distancias(red, gente);
        String mal = "";
        var losGrupos = new HashSet<List<String>>();
        var losPuentes = new ArrayList<String>();
        for (int a = 0; a < cuantas; a++) {
            String ana = gente.get(a);
            int[] lejos = d[a];
            var alcance = alcance(red, ana);
            for (int x = 0; x < alcance.size(); x++) {
                int pasos = x;
                if (alcance.get(x) != Arrays.stream(lejos).filter(y -> y == pasos).count()) mal = "alcance";
            }
            var sugeridas = new TreeMap<String, Long>();
            for (Punto p : sugiere(red, ana, 99)) sugeridas.put(p.quien(), p.puntos());
            var grupo = new ArrayList<String>();
            for (int b = 0; b < cuantas; b++) {
                String bea = gente.get(b);
                if (camino(red, ana, bea).size() != (lejos[b] < 99 ? lejos[b] + 1 : 0)) mal = "grados";
                if (lejos[b] == 2 ? !Objects.equals(sugeridas.get(bea), (long) comunes(red, ana, bea).size()) : sugeridas.containsKey(bea)) mal = "sugiere";
                if (lejos[b] < 99) grupo.add(bea);
                if (a < b && lejos[b] == 1 && parte(red, ana, bea)) losPuentes.add(ana + " " + bea);
            }
            losGrupos.add(grupo);
        }
        if (!losGrupos.equals(new HashSet<>(grupos(red)))) mal = "grupos";
        if (!losPuentes.equals(puentes(red))) mal = "puentes";
        if (!mal.isEmpty()) return "falla " + mal + ": " + red.de;
    }
    return "bien";
}
// @fin

// @parte mide
String mide(int n) {
    var red = new Red();
    for (int i = 0; i < n; i++) red.persona("p" + i);
    for (int k = 0; k < 5 * n; k++) {
        long a = dado(n), b = dado(n);
        red.amigos("p" + a, "p" + b);
        red.sigue("p" + a, "p" + b * b / n); // los números bajos salen más: son las famosas
    }
    var hace = new LinkedHashMap<String, Supplier<Object>>();
    hace.put("grados", () -> camino(red, "p0", "p1").size() - 1 + " pasos");
    hace.put("alcance", () -> alcance(red, "p0"));
    hace.put("sugiere", () -> sugiere(red, "p0", 1).get(0).puntos());
    hace.put("grupos", () -> grupos(red).size());
    hace.put("puentes", () -> puentes(red).size());
    hace.put("influyentes", () -> influyentes(red, 1).get(0).quien());
    var sale = new ArrayList<String>();
    hace.forEach((nombre, f) -> {
        long t = System.nanoTime();
        Object r = f.get();
        sale.add(nombre + ": " + r + ", %.1f ms".formatted((System.nanoTime() - t) / 1e6));
    });
    return String.join("\n", sale);
}
// @fin

Red red = new Red();
Map<String, Integer> NOMBRES = Map.of("comunes", 2, "grados", 2, "fuera", 2, "de", 1, "alcance", 1, "sugiere", 1); // cuántas personas tienen que existir
int total(Map<String, Set<String>> grafo) { return grafo.values().stream().mapToInt(Set::size).sum(); }
String junta(Collection<?> xs, String con, String siNo) { return xs.isEmpty() ? siNo : xs.stream().map(String::valueOf).collect(Collectors.joining(con)); }
String enLineas(List<Punto> ps, String siNo) { return junta(ps.stream().map(p -> p.quien() + " " + p.puntos()).toList(), "\n", siNo); }

String haz(String linea) throws IOException {
    if (linea.isBlank()) return "";
    String[] partes = linea.strip().split("\\s+");
    String orden = partes[0], a = partes.length > 1 ? partes[1] : "", b = partes.length > 2 ? partes[2] : "";
    for (int i = 1; i <= NOMBRES.getOrDefault(orden, 0); i++) if (!red.de.containsKey(partes[i])) return "no conozco a " + partes[i];
    switch (orden) {
        case "carga":
            red = new Red();
            for (String l : Files.readAllLines(Path.of(a))) haz(l);
            return haz("datos");
        case "amigos": red.amigos(a, b); return "";
        case "sigue": red.sigue(a, b); return "";
        case "fuera": return red.fuera(a, b) ? "si" : "no";
        case "de": return junta(red.de.get(a), " ", "nadie");
        case "datos": return red.de.size() + " personas, " + total(red.de) / 2 + " amistades, " + total(red.sigueA) + " seguimientos";
        case "comunes": return junta(comunes(red, a, b), " ", "ninguna");
        case "grados": {
            var c = camino(red, a, b);
            return c.isEmpty() ? "no estan unidos" : c.size() - 1 + ": " + String.join(" ", c);
        }
        case "alcance": return junta(alcance(red, a), " ", "");
        case "sugiere": return enLineas(sugiere(red, a, Integer.parseInt(b)), "nadie");
        case "grupos": return junta(grupos(red).stream().map(g -> g.size() + ": " + String.join(" ", g)).toList(), "\n", "");
        case "puentes": return junta(puentes(red), "\n", "ninguno");
        case "influyentes": return enLineas(influyentes(red, Integer.parseInt(a)), "nadie");
    }
    semilla = Long.parseLong(a);
    return orden.equals("azar") ? pruebaAzar(Integer.parseInt(b)) : mide(Integer.parseInt(b));
}

void main() throws IOException {
    var entra = new BufferedReader(new InputStreamReader(System.in, "UTF-8"));
    for (String linea; (linea = entra.readLine()) != null; ) {
        String sale = haz(linea);
        if (!sale.isEmpty()) IO.println(sale);
    }
}
