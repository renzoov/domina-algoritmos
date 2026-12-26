// Comparador de textos como el de Git: solución.
import java.util.regex.Pattern;

// @parte comun
/** t[i][j]: cuántas líneas comunes hay desde a[i] y b[j] hasta el final */
int[][] tabla(List<String> a, List<String> b) {
    var t = new int[a.size() + 1][b.size() + 1];
    for (int i = a.size() - 1; i >= 0; i--)
        for (int j = b.size() - 1; j >= 0; j--)
            t[i][j] = a.get(i).equals(b.get(j)) ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]);
    return t;
}

List<String> comun(List<String> a, List<String> b) {
    var t = tabla(a, b);
    var sale = new ArrayList<String>();
    for (int i = 0, j = 0; i < a.size() && j < b.size(); ) {
        if (a.get(i).equals(b.get(j))) {
            sale.add(a.get(i++));
            j++;
        } else if (t[i + 1][j] >= t[i][j + 1]) i++;
        else j++;
    }
    return sale;
}
// @fin

// @parte myers
record Paso(char que, String linea) {}
record Guion(List<Paso> pasos, long trabajo) {
    long cambios() { return pasos.stream().filter(p -> p.que() != '=').count(); }
}

/** ¿Se llega a la diagonal k bajando (línea nueva) o yendo a la derecha (línea fuera)? */
boolean baja(int[] v, int k, int d, int o) { return k == -d || k != d && v[k - 1 + o] < v[k + 1 + o]; }

/** El guion más corto, y cuántos pasos dio */
Guion myers(List<String> a, List<String> b) {
    int n = a.size(), m = b.size(), o = n + m + 1; // la diagonal k se guarda en la casilla k + o
    var v = new int[2 * o + 1];
    var fotos = new ArrayList<int[]>();
    long trabajo = 0;
    for (int d = 0; ; d++) {
        fotos.add(Arrays.copyOfRange(v, o - d - 1, o + d + 2)); // hasta dónde se llegaba con d - 1 cambios
        for (int k = -d; k <= d; k += 2) {
            int x = baja(v, k, d, o) ? v[k + 1 + o] : v[k - 1 + o] + 1;
            for (; x < n && x - k < m && a.get(x).equals(b.get(x - k)); x++) trabajo++; // las líneas iguales salen gratis
            v[k + o] = x;
            trabajo++;
            if (x >= n && x - k >= m) return new Guion(vuelve(a, b, fotos), trabajo);
        }
    }
}

/** Del final al principio, deshaciendo cada paso con las fotos */
List<Paso> vuelve(List<String> a, List<String> b, List<int[]> fotos) {
    var sale = new LinkedList<Paso>();
    int x = a.size(), y = b.size();
    for (int d = fotos.size() - 1; d >= 0; d--) {
        int[] v = fotos.get(d);
        int k = x - y, antes = baja(v, k, d, d + 1) ? k + 1 : k - 1, px = v[antes + d + 1], py = px - antes;
        while (x > px && y > py && x > 0 && y > 0) {
            sale.addFirst(new Paso('=', a.get(--x)));
            y--;
        }
        if (d > 0) {
            sale.addFirst(x == px ? new Paso('+', b.get(py)) : new Paso('-', a.get(px)));
            x = px;
            y = py;
        }
    }
    return sale;
}
// @fin

// @parte diff
record Trozo(int va, int na, int vb, int nb, List<String> renglones) {}

int cuenta(List<Paso> pasos, char fuera) { return (int) pasos.stream().filter(p -> p.que() != fuera).count(); }

/** Parte el guion en trozos con cambios */
List<Trozo> trozos(List<Paso> pasos, int contexto) {
    var guion = new ArrayList<>(pasos);
    var grupos = new ArrayList<int[]>();
    for (int i = 0; i < guion.size(); i++) {
        if (guion.get(i).que() == '=') continue;
        if (!grupos.isEmpty() && i - grupos.getLast()[1] <= 2 * contexto + 1) grupos.getLast()[1] = i; // dos cambios cercanos comparten trozo
        else grupos.add(new int[] {i, i});
    }
    var sale = new ArrayList<Trozo>();
    for (int[] g : grupos) {
        int desde = Math.max(0, g[0] - contexto);
        var antes = guion.subList(0, desde);
        var dentro = guion.subList(desde, Math.min(guion.size(), g[1] + contexto + 1));
        int na = cuenta(dentro, '+'), nb = cuenta(dentro, '-');
        sale.add(new Trozo(cuenta(antes, '+') + (na > 0 ? 1 : 0), na, cuenta(antes, '-') + (nb > 0 ? 1 : 0), nb,
            dentro.stream().map(p -> (p.que() == '=' ? ' ' : p.que()) + p.linea()).toList()));
    }
    return sale;
}

String escribeDiff(List<Trozo> ts) {
    if (ts.isEmpty()) return "sin cambios";
    var sale = new ArrayList<>(List.of("--- viejo", "+++ nuevo"));
    for (Trozo t : ts) {
        sale.add("@@ -%d,%d +%d,%d @@".formatted(t.va(), t.na(), t.vb(), t.nb()));
        sale.addAll(t.renglones());
    }
    return String.join("\n", sale);
}
// @fin

// @parte palabras
String palabras(String vieja, String nueva) {
    var sale = new StringJoiner(" ");
    var guion = new ArrayList<>(myers(List.of(vieja.strip().split(" +")), List.of(nueva.strip().split(" +"))).pasos());
    for (int i = 0, j; i < guion.size(); i = j) {
        char que = guion.get(i).que();
        for (j = i; j < guion.size() && guion.get(j).que() == que; ) j++; // palabras seguidas del mismo tipo, juntas
        String juntas = guion.subList(i, j).stream().map(Paso::linea).collect(Collectors.joining(" "));
        sale.add(que == '=' ? juntas : que == '-' ? "[-" + juntas + "-]" : "{+" + juntas + "+}");
    }
    return sale.toString();
}
// @fin

// @parte aplica
Pattern CABEZA = Pattern.compile("^@@ -(\\d+),(\\d+) \\+(\\d+),(\\d+) @@");

List<Trozo> leeParche(List<String> lineas) {
    var ts = new ArrayList<Trozo>();
    for (String linea : lineas) {
        var m = CABEZA.matcher(linea);
        if (m.find()) ts.add(new Trozo(Integer.parseInt(m.group(1)), Integer.parseInt(m.group(2)), Integer.parseInt(m.group(3)), Integer.parseInt(m.group(4)), new ArrayList<>()));
        else if (!ts.isEmpty()) ts.getLast().renglones().add(linea); // las dos primeras líneas son los nombres
    }
    return ts;
}

List<Trozo> alReves(List<Trozo> ts) {
    return ts.stream().map(t -> new Trozo(t.vb(), t.nb(), t.va(), t.na(), t.renglones().stream()
        .map(r -> (r.charAt(0) == '-' ? '+' : r.charAt(0) == '+' ? '-' : ' ') + r.substring(1)).toList())).toList();
}

List<String> sin(List<String> renglones, char fuera) { return renglones.stream().filter(r -> r.charAt(0) != fuera).map(r -> r.substring(1)).toList(); }

/** Las líneas nuevas, y los avisos aparte. Si un trozo no encaja, null y el motivo en los avisos */
List<String> aplica(List<String> lineas, List<Trozo> ts, List<String> avisos) {
    var sale = new ArrayList<String>();
    int usadas = 0, movido = 0, numero = 0;
    for (Trozo t : ts) {
        numero++;
        var busca = sin(t.renglones(), '+');
        int espera = t.va() - (t.na() > 0 ? 1 : 0) + movido, donde = -1;
        for (int p = usadas; p + t.na() <= lineas.size(); p++) // el sitio que encaja más cerca de lo esperado
            if ((donde < 0 || Math.abs(p - espera) < Math.abs(donde - espera)) && lineas.subList(p, p + t.na()).equals(busca)) donde = p;
        if (donde < 0) {
            avisos.clear();
            avisos.add("el trozo " + numero + " no encaja");
            return null;
        }
        if (donde != espera) avisos.add("trozo " + numero + " movido " + (donde - espera));
        movido += donde - espera;
        sale.addAll(lineas.subList(usadas, donde));
        sale.addAll(sin(t.renglones(), '-'));
        usadas = donde + t.na();
    }
    sale.addAll(lineas.subList(usadas, lineas.size()));
    return sale;
}
// @fin

// @parte azar
long s;
int dado(int tope) { return (int) ((s = s * 48271 % 2147483647) % tope); }

List<String> texto() {
    var sale = new ArrayList<String>();
    for (int quedan = dado(12); quedan > 0; quedan--) sale.add("" + dado(3));
    return sale;
}

boolean da(List<String> lineas, List<Trozo> ts, List<String> quiero) {
    var avisos = new ArrayList<String>();
    return quiero.equals(aplica(lineas, ts, avisos)) && avisos.isEmpty();
}

String azar(long semilla, int n) {
    s = semilla;
    for (int vez = 0; vez < n; vez++) {
        List<String> a = texto(), b = texto();
        var guion = myers(a, b);
        var ts = leeParche(List.of(escribeDiff(trozos(guion.pasos(), vez % 4)).split("\n")));
        String mal = guion.cambios() != a.size() + b.size() - 2 * comun(a, b).size() ? "minimo" : !da(a, ts, b) ? "aplica" : !da(b, alReves(ts), a) ? "deshace" : "";
        if (!mal.isEmpty()) return "falla " + mal + ": " + String.join(" ", a) + " | " + String.join(" ", b);
    }
    return "bien";
}
// @fin

// @parte compara
String compara(long semilla, int n, int c, boolean tiempos) {
    s = semilla;
    var a = new ArrayList<String>();
    for (int i = 0; i < n; i++) a.add("linea " + dado(1000));
    var b = new ArrayList<>(a);
    for (int i = 0; i < c; i++) b.set(dado(n), "cambio " + i);
    long t0 = System.nanoTime();
    tabla(a, b);
    long t1 = System.nanoTime();
    var guion = myers(a, b);
    long t2 = System.nanoTime();
    String sale = "tabla " + (long) n * n + " casillas, myers " + guion.trabajo() + " pasos, " + guion.cambios() + " cambios";
    return tiempos ? sale + "\ntabla %.1f ms, myers %.1f ms".formatted((t1 - t0) / 1e6, (t2 - t1) / 1e6) : sale;
}
// @fin

List<String> viejo = new ArrayList<>(), nuevo = new ArrayList<>();
List<String> lee(String archivo) throws IOException { return Files.readAllLines(Path.of(archivo)); }
void escribe(String archivo, List<String> lineas) throws IOException { Files.writeString(Path.of(archivo), lineas.stream().map(l -> l + "\n").collect(Collectors.joining())); }

String conParche(String[] a, boolean gira) throws IOException {
    var ts = leeParche(lee(a[1]));
    var avisos = new ArrayList<String>();
    var sale = aplica(lee(a[0]), gira ? alReves(ts) : ts, avisos);
    if (sale != null) {
        escribe(a[2], sale);
        avisos.addFirst("trozos aplicados: " + ts.size());
    }
    return String.join("\n", avisos);
}

String haz(String orden, String[] a) throws IOException {
    String todo = String.join(" ", a);
    switch (orden) {
        case "viejo": viejo.add(todo); return "";
        case "nuevo": nuevo.add(todo); return "";
        case "limpia": viejo.clear(); nuevo.clear(); return "";
        case "comun": {
            var c = comun(viejo, nuevo);
            return (c.size() + "\n" + String.join("\n", c)).strip();
        }
        case "myers": {
            var g = myers(viejo, nuevo);
            return (g.cambios() + " cambios\n" + g.pasos().stream().map(p -> "" + p.que()).collect(Collectors.joining())).strip();
        }
        case "diff": return escribeDiff(trozos(myers(viejo, nuevo).pasos(), Integer.parseInt(a[0])));
        case "palabras": return palabras(todo.split("\\|")[0], todo.split("\\|")[1]);
        case "crea": {
            var ts = trozos(myers(lee(a[0]), lee(a[1])).pasos(), 3);
            escribe(a[2], List.of(escribeDiff(ts).split("\n")));
            return "trozos: " + ts.size();
        }
        case "aplica": case "deshace": return conParche(a, orden.equals("deshace"));
        case "iguales": return lee(a[0]).equals(lee(a[1])) ? "si" : "no";
        case "azar": return azar(Long.parseLong(a[0]), Integer.parseInt(a[1]));
        default: return compara(Long.parseLong(a[0]), Integer.parseInt(a[1]), Integer.parseInt(a[2]), orden.equals("mide"));
    }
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
