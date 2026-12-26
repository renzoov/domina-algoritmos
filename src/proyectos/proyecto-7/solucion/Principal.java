// Laberintos y sudokus: solución.

long semilla;
int azar(int tope) { return (int) ((semilla = semilla * 48271 % 2147483647) % tope); }

// @parte laberinto
/** Las celdas se numeran por filas. De cada una se guarda a cuáles se puede pasar */
class Laberinto {
    int filas, columnas;
    List<Set<Integer>> pasa = new ArrayList<>();
    List<String> pasos = new ArrayList<>(); // para la animación

    Laberinto(int filas, int columnas) {
        this.filas = filas;
        this.columnas = columnas;
        for (int i = 0; i < filas * columnas; i++) pasa.add(new HashSet<>());
    }

    /** Arriba, derecha, abajo, izquierda: las que caen dentro */
    List<Integer> vecinas(int i) {
        int f = i / columnas, c = i % columnas;
        var sale = new ArrayList<Integer>();
        if (f > 0) sale.add(i - columnas);
        if (c < columnas - 1) sale.add(i + 1);
        if (f < filas - 1) sale.add(i + columnas);
        if (c > 0) sale.add(i - 1);
        return sale;
    }

    void abre(int a, int b) {
        pasa.get(a).add(b);
        pasa.get(b).add(a);
        pasos.add("abre " + a + " " + b);
    }

    String dibuja(Collection<Integer> camino) {
        var marcadas = new HashSet<>(camino);
        var sale = new StringBuilder("+" + "---+".repeat(columnas));
        for (int f = 0; f < filas; f++) {
            var celdas = new StringBuilder("\n|");
            var suelo = new StringBuilder("\n+");
            for (int i = f * columnas; i < (f + 1) * columnas; i++) {
                celdas.append(marcadas.contains(i) ? " o " : "   ").append(pasa.get(i).contains(i + 1) ? " " : "|");
                suelo.append(pasa.get(i).contains(i + columnas) ? "   +" : "---+");
            }
            sale.append(celdas).append(suelo);
        }
        return sale.toString();
    }
}
// @fin

// @parte dfs
/** Cava por donde pueda; si se queda sin salida, retrocede */
Laberinto conDfs(int filas, int columnas) {
    var lab = new Laberinto(filas, columnas);
    var vistas = new HashSet<>(Set.of(0));
    var pila = new ArrayDeque<>(List.of(0));
    while (!pila.isEmpty()) {
        int i = pila.getLast();
        var libres = lab.vecinas(i).stream().filter(j -> !vistas.contains(j)).toList();
        if (libres.isEmpty()) {
            pila.removeLast();
            continue;
        }
        int j = libres.get(azar(libres.size()));
        lab.abre(i, j);
        vistas.add(j);
        pila.addLast(j);
    }
    return lab;
}
// @fin

// @parte kruskal
int jefe(int[] padre, int i) {
    while (padre[i] != i) i = padre[i] = padre[padre[i]];
    return i;
}

/** Baraja las paredes. Tira cada una si separa dos zonas que aún no se tocan */
Laberinto conKruskal(int filas, int columnas) {
    var lab = new Laberinto(filas, columnas);
    int n = filas * columnas;
    var padre = new int[n];
    var paredes = new ArrayList<int[]>();
    for (int i = 0; i < n; i++) {
        padre[i] = i;
        for (int j : lab.vecinas(i)) if (j > i) paredes.add(new int[] {i, j});
    }
    for (int i = paredes.size() - 1; i > 0; i--) Collections.swap(paredes, i, azar(i + 1));
    for (int[] p : paredes) {
        int a = jefe(padre, p[0]), b = jefe(padre, p[1]);
        if (a == b) continue;
        padre[a] = b;
        lab.abre(p[0], p[1]);
    }
    return lab;
}
// @fin

// @parte bfs
record Salida(List<Integer> camino, List<Integer> miradas) {}

/** De la primera celda a la última. Devuelve el camino y las celdas miradas, en orden */
Salida resuelve(Laberinto lab) {
    int meta = lab.pasa.size() - 1;
    var viene = new HashMap<>(Map.of(0, -1));
    var cola = new ArrayDeque<>(List.of(0));
    var miradas = new ArrayList<Integer>();
    while (!cola.isEmpty()) {
        int i = cola.remove();
        miradas.add(i);
        if (i == meta) break;
        for (int j : lab.vecinas(i))
            if (lab.pasa.get(i).contains(j) && !viene.containsKey(j)) {
                viene.put(j, i);
                cola.add(j);
            }
    }
    var camino = new LinkedList<Integer>();
    for (int i = meta; i != -1; i = viene.get(i)) camino.addFirst(i);
    return new Salida(camino, miradas);
}
// @fin

int callejones(Laberinto lab) { return (int) lab.pasa.stream().filter(p -> p.size() == 1).count(); }

// @parte compara
String compara(int n) {
    var sale = new ArrayList<String>();
    for (String nombre : List.of("dfs", "kruskal")) {
        int camino = 0, cierres = 0, mira = 0;
        for (int vez = 0; vez < 20; vez++) {
            var lab = nombre.equals("dfs") ? conDfs(n, n) : conKruskal(n, n);
            var r = resuelve(lab);
            camino += r.camino().size();
            mira += r.miradas().size();
            cierres += callejones(lab);
        }
        sale.add(nombre + ": camino " + camino / 20 + ", callejones " + 100 * cierres / (20 * n * n) + "%, mira " + mira / 20);
    }
    return String.join("\n", sale);
}
// @fin

// @parte sudoku
int[] lee(String texto) { return texto.chars().map(x -> Character.isDigit(x) ? x - '0' : 0).toArray(); }

/** ¿Puede ir x en la casilla i? Mira su fila, su columna y su cuadro */
boolean cabe(int[] g, int i, int x) {
    int f = i / 9, c = i % 9, f0 = f - f % 3, c0 = c - c % 3;
    for (int k = 0; k < 9; k++)
        if (g[f * 9 + k] == x || g[k * 9 + c] == x || g[(f0 + k / 3) * 9 + c0 + k % 3] == x) return false;
    return true;
}

class Sudoku {
    int[] g;
    int puestos;
    List<String> pasos = new ArrayList<>();

    Sudoku(int[] g) { this.g = g; }

    boolean resuelve(int i) {
        while (i < 81 && g[i] > 0) i++;
        if (i == 81) return true;
        for (int x = 1; x <= 9; x++) {
            if (!cabe(g, i, x)) continue;
            g[i] = x;
            puestos++;
            if (resuelve(i + 1)) return true;
            g[i] = 0; // vuelta atrás
        }
        return false;
    }
    // @fin

    // @parte rapido
    int[] opciones(int i) { return IntStream.rangeClosed(1, 9).filter(x -> cabe(g, i, x)).toArray(); }

    /** La casilla vacía con menos opciones, o -1 si el tablero está lleno */
    int masClara() {
        int mejor = -1, menos = 10;
        for (int i = 0; i < 81; i++)
            if (g[i] == 0 && opciones(i).length < menos) {
                mejor = i;
                menos = opciones(i).length;
            }
        return mejor;
    }

    boolean rapido() {
        int i = masClara();
        if (i < 0) return true;
        for (int x : opciones(i)) { // si no hay ninguna, se vuelve atrás ya
            g[i] = x;
            puestos++;
            pasos.add("pon " + i + " " + x);
            if (rapido()) return true;
            g[i] = 0;
            pasos.add("quita " + i);
        }
        return false;
    }
    // @fin

    // @parte soluciones
    /** Cuántas soluciones hay, sin pasar de tope */
    int cuenta(int tope) {
        int i = masClara(), hay = 0;
        if (i < 0) return 1;
        for (int x : opciones(i)) {
            if (hay >= tope) break;
            g[i] = x;
            hay += cuenta(tope - hay);
            g[i] = 0;
        }
        return hay;
    }
    // @fin

    /** ¿Hay ya dos números iguales que se ven? */
    boolean choca() {
        for (int i = 0; i < 81; i++) {
            int x = g[i];
            if (x == 0) continue;
            g[i] = 0;
            boolean bien = cabe(g, i, x);
            g[i] = x;
            if (!bien) return true;
        }
        return false;
    }

    String dibuja() {
        var sale = new StringBuilder();
        for (int i = 0; i < 81; i++) sale.append(i == 0 ? "" : i % 9 == 0 ? "\n" : i % 3 == 0 ? " " : "").append(g[i]);
        return sale.toString();
    }
}

Laberinto actual;

String genera(String cual, String[] a, int desde) {
    semilla = Long.parseLong(a[desde]);
    int f = Integer.parseInt(a[desde + 1]), c = Integer.parseInt(a[desde + 2]);
    actual = cual.equals("dfs") ? conDfs(f, c) : conKruskal(f, c);
    return actual.dibuja(List.of());
}

String haz(String orden, String[] a) {
    switch (orden) {
        case "dfs": case "kruskal": return genera(orden, a, 0);
        case "datos": return "pasillos " + actual.pasa.stream().mapToInt(Set::size).sum() / 2 + ", callejones " + callejones(actual);
        case "resuelve": {
            var r = resuelve(actual);
            return "camino " + r.camino().size() + ", mira " + r.miradas().size() + "\n" + actual.dibuja(r.camino());
        }
        case "compara": semilla = Long.parseLong(a[0]); return compara(Integer.parseInt(a[1]));
        case "graba": {
            genera(a[0], a, 1);
            var r = resuelve(actual);
            var sale = new ArrayList<>(List.of("laberinto " + a[2] + " " + a[3]));
            sale.addAll(actual.pasos);
            for (int i : r.miradas()) sale.add("mira " + i);
            sale.add("camino " + r.camino().stream().map(String::valueOf).collect(Collectors.joining(" ")));
            return String.join("\n", sale);
        }
    }
    var s = new Sudoku(lee(a[0]));
    if (orden.equals("graba-sudoku")) {
        s.rapido();
        return "sudoku " + a[0] + "\n" + String.join("\n", s.pasos);
    }
    if (orden.equals("soluciones")) return s.choca() ? "ninguna" : List.of("ninguna", "una", "varias").get(s.cuenta(2));
    if (s.choca() || !(orden.equals("sudoku") ? s.resuelve(0) : s.rapido())) return "sin solucion";
    return s.dibuja() + "\npuestos " + s.puestos;
}

void main() throws IOException {
    var entra = new BufferedReader(new InputStreamReader(System.in, "UTF-8"));
    for (String linea; (linea = entra.readLine()) != null; ) {
        if (linea.isBlank()) continue;
        String[] partes = linea.strip().split("\\s+");
        IO.println(haz(partes[0], Arrays.copyOfRange(partes, 1, partes.length)));
    }
}
