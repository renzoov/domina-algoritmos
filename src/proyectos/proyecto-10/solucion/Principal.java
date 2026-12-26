// Planificador de tareas: solución.

// @parte tareas
class Plan {
    Map<String, Integer> horas = new LinkedHashMap<>();
    Map<String, Set<String>> antes = new LinkedHashMap<>(); // tarea -> las que van antes, sin repetir

    void tarea(String nombre, int cuantas, Collection<String> previas) {
        horas.put(nombre, cuantas);
        antes.put(nombre, new TreeSet<>(previas));
    }

    Set<String> falta() {
        var sale = new TreeSet<String>();
        antes.values().forEach(sale::addAll);
        sale.removeAll(horas.keySet());
        return sale;
    }

    /** Lo mismo al revés: a quién desbloquea cada una */
    Map<String, List<String>> despues() {
        var sale = new HashMap<String, List<String>>();
        for (String t : horas.keySet()) sale.put(t, new ArrayList<>());
        antes.forEach((t, xs) -> xs.forEach(a -> sale.get(a).add(t)));
        return sale;
    }

    Map<String, Integer> faltan() {
        var sale = new HashMap<String, Integer>();
        antes.forEach((t, xs) -> sale.put(t, xs.size()));
        return sale;
    }
}
// @fin

// @parte orden
/** Kahn, con un montículo para que los empates salgan por orden alfabético */
List<String> orden(Plan plan) {
    var faltan = plan.faltan();
    var despues = plan.despues();
    var listas = new PriorityQueue<String>();
    var sale = new ArrayList<String>();
    faltan.forEach((t, n) -> { if (n == 0) listas.add(t); });
    while (!listas.isEmpty()) {
        String t = listas.remove();
        sale.add(t);
        for (String s : despues.get(t)) if (faltan.merge(s, -1, Integer::sum) == 0) listas.add(s);
    }
    return sale; // si faltan tareas, hay un círculo
}

Collection<List<String>> tandas(Plan plan) {
    var numero = new TreeMap<String, Integer>();
    for (String t : orden(plan)) numero.put(t, plan.antes.get(t).stream().mapToInt(a -> numero.get(a) + 1).max().orElse(0));
    var sale = new TreeMap<Integer, List<String>>();
    numero.forEach((t, k) -> sale.computeIfAbsent(k, x -> new ArrayList<>()).add(t));
    return sale.values();
}
// @fin

// @parte circulo
/** Un círculo, empezando por su primera tarea en orden alfabético, o nada */
List<String> circulo(Plan plan) {
    var atascadas = new TreeSet<>(plan.horas.keySet());
    atascadas.removeAll(new HashSet<>(orden(plan)));
    if (atascadas.isEmpty()) return List.of();
    var camino = new ArrayList<String>();
    String t = atascadas.first();
    while (!camino.contains(t)) { // una atascada siempre espera a otra atascada
        camino.add(t);
        t = plan.antes.get(t).stream().filter(atascadas::contains).findFirst().get();
    }
    var giro = new ArrayList<>(camino.subList(camino.indexOf(t), camino.size()));
    Collections.rotate(giro, -giro.indexOf(Collections.min(giro)));
    return giro;
}
// @fin

// @parte critica
record Tiempos(Map<String, Integer> pronto, Map<String, Integer> tarde, int total) {}

/** Lo antes que puede empezar cada una, lo más tarde que debe, y el total */
Tiempos tiempos(Plan plan) {
    var pasos = orden(plan);
    var despues = plan.despues();
    var pronto = new HashMap<String, Integer>();
    var tarde = new HashMap<String, Integer>();
    int total = 0;
    for (String t : pasos) {
        int hora = plan.antes.get(t).stream().mapToInt(a -> pronto.get(a) + plan.horas.get(a)).max().orElse(0);
        pronto.put(t, hora);
        total = Math.max(total, hora + plan.horas.get(t));
    }
    for (String t : pasos.reversed()) tarde.put(t, despues.get(t).stream().mapToInt(tarde::get).min().orElse(total) - plan.horas.get(t));
    return new Tiempos(pronto, tarde, total);
}

/** Una cadena de tareas sin holgura, del principio al final */
List<String> critica(Plan plan) {
    var x = tiempos(plan);
    var cadena = new ArrayList<String>();
    int hora = 0;
    for (String t : orden(plan)) {
        boolean justa = x.pronto().get(t).equals(x.tarde().get(t)) && x.pronto().get(t) == hora;
        if (!justa || !cadena.isEmpty() && !plan.antes.get(t).contains(cadena.getLast())) continue;
        cadena.add(t);
        hora += plan.horas.get(t);
    }
    return cadena;
}
// @fin

// @parte reparte
record Turno(int hora, int quien, String tarea) {}
record Reparto(List<Turno> turnos, int fin) {}

/** Cuando alguien queda libre, coge la tarea lista más urgente */
Reparto reparte(Plan plan, int personas) {
    var tarde = tiempos(plan).tarde();
    var faltan = plan.faltan();
    var despues = plan.despues();
    // urgente = la que antes tiene que empezar; si empatan, por orden alfabético
    var listas = new PriorityQueue<String>(Comparator.<String>comparingInt(tarde::get).thenComparing(Comparator.naturalOrder()));
    var libres = new PriorityQueue<Integer>();
    var haciendo = new PriorityQueue<Turno>(Comparator.comparingInt(Turno::hora));
    var turnos = new ArrayList<Turno>();
    faltan.forEach((t, n) -> { if (n == 0) listas.add(t); });
    for (int i = 1; i <= personas; i++) libres.add(i);
    int hora = 0;
    while (!listas.isEmpty() || !haciendo.isEmpty()) {
        while (!listas.isEmpty() && !libres.isEmpty()) {
            var turno = new Turno(hora, libres.remove(), listas.remove());
            turnos.add(turno);
            haciendo.add(new Turno(hora + plan.horas.get(turno.tarea()), turno.quien(), turno.tarea()));
        }
        hora = haciendo.peek().hora(); // salta a la próxima que acaba
        while (!haciendo.isEmpty() && haciendo.peek().hora() == hora) {
            var x = haciendo.remove();
            libres.add(x.quien());
            for (String s : despues.get(x.tarea())) if (faltan.merge(s, -1, Integer::sum) == 0) listas.add(s);
        }
    }
    return new Reparto(turnos, hora);
}
// @fin

// @parte huecos
record Rato(int desde, int hasta) {}

/** Une los que se pisan o se tocan */
List<Rato> junta(List<Rato> ratos) {
    var sale = new ArrayList<Rato>();
    for (Rato r : ratos.stream().sorted(Comparator.comparingInt(Rato::desde)).toList()) {
        if (!sale.isEmpty() && r.desde() <= sale.getLast().hasta()) {
            Rato u = sale.removeLast();
            sale.add(new Rato(u.desde(), Math.max(u.hasta(), r.hasta())));
        } else sale.add(r);
    }
    return sale;
}

List<Rato> huecos(List<Rato> ocupado, int desde, int hasta) {
    var sale = new ArrayList<Rato>();
    for (Rato r : junta(ocupado)) {
        if (r.desde() > desde && desde < hasta) sale.add(new Rato(desde, Math.min(r.desde(), hasta)));
        desde = Math.max(desde, r.hasta());
    }
    if (desde < hasta) sale.add(new Rato(desde, hasta));
    return sale;
}
// @fin

// @parte calendario
/** De horas de trabajo a horas del calendario: se saltan los ratos ocupados */
int alReloj(List<Rato> ocupado, int hora, boolean acaba) {
    for (Rato r : junta(ocupado)) {
        if (hora < r.desde() || acaba && hora == r.desde()) break; // lo que acaba justo al empezar un rato ocupado, acaba ahí
        hora += r.hasta() - r.desde();
    }
    return hora;
}
// @fin

long semilla;
int dado(int tope) { return (int) ((semilla = semilla * 48271 % 2147483647) % tope); }

// @parte azar
String pruebaAzar(int n) {
    for (int vez = 0; vez < n; vez++) {
        var plan = new Plan();
        int cuantas = 1 + dado(6);
        for (int i = 0; i < cuantas; i++) { // casi siempre se mira atrás; a veces, a cualquiera
            int tope = dado(8) == 0 ? cuantas : i, horas = 1 + dado(9);
            var antes = new ArrayList<String>();
            for (int k = dado(3); k > 0 && tope > 0; k--) antes.add("t" + dado(tope));
            plan.tarea("t" + i, horas, antes);
        }
        String mal = revisa(plan);
        if (!mal.isEmpty()) return "falla " + mal + ": " + plan.horas + " " + plan.antes;
    }
    return "bien";
}

/** Prueba todos los órdenes: ¿hay alguno que respete las dependencias? */
boolean sePuede(Plan plan, Set<String> hechas) {
    if (hechas.size() == plan.horas.size()) return true;
    for (String t : plan.horas.keySet()) {
        if (hechas.contains(t) || !hechas.containsAll(plan.antes.get(t))) continue;
        var otras = new HashSet<>(hechas);
        otras.add(t);
        if (sePuede(plan, otras)) return true;
    }
    return false;
}

String revisa(Plan plan) {
    var pasos = orden(plan);
    var giro = circulo(plan);
    boolean bien = sePuede(plan, Set.of());
    for (int i = 0; i < pasos.size(); i++) if (!pasos.subList(0, i).containsAll(plan.antes.get(pasos.get(i)))) return "orden";
    if (bien != (pasos.size() == plan.horas.size())) return "orden";
    for (int i = 0; i < giro.size(); i++) if (!plan.antes.get(giro.get(i)).contains(giro.get((i + 1) % giro.size()))) return "circulo";
    if (giro.isEmpty() != bien) return "circulo";
    if (!bien) return "";
    int total = tiempos(plan).total(), trabajo = plan.horas.values().stream().mapToInt(h -> h).sum();
    if (critica(plan).stream().mapToInt(plan.horas::get).sum() != total || total != reparte(plan, plan.horas.size()).fin()) return "critica";
    var dos = reparte(plan, 2);
    var empieza = new HashMap<String, Integer>();
    for (Turno t : dos.turnos()) empieza.put(t.tarea(), t.hora());
    for (Turno t : dos.turnos()) {
        if (pasos.stream().filter(s -> empieza.get(s) <= t.hora() && t.hora() < empieza.get(s) + plan.horas.get(s)).count() > 2) return "reparte";
        for (String a : plan.antes.get(t.tarea())) if (empieza.get(a) + plan.horas.get(a) > t.hora()) return "reparte";
    }
    if (reparte(plan, 1).fin() != trabajo || dos.fin() < total || 2 * dos.fin() < trabajo || dos.fin() > trabajo) return "reparte";
    var ocupado = new ArrayList<Rato>();
    for (int k = dado(5); k > 0; k--) {
        int a = dado(20);
        ocupado.add(new Rato(a, a + 1 + dado(5)));
    }
    var libres = IntStream.range(0, 24).filter(h -> ocupado.stream().noneMatch(r -> r.desde() <= h && h < r.hasta())).boxed().toList();
    if (!huecos(ocupado, 0, 24).stream().flatMap(r -> IntStream.range(r.desde(), r.hasta()).boxed()).toList().equals(libres)) return "huecos";
    for (int i = 0; i < libres.size(); i++) if (alReloj(ocupado, i, false) != libres.get(i)) return "calendario";
    return "";
}
// @fin

Plan plan = new Plan();
List<Rato> ocupado = new ArrayList<>();

String enTurnos(int personas, List<Rato> ratos) {
    var r = reparte(plan, personas);
    var sale = new StringBuilder();
    for (Turno t : r.turnos())
        sale.append(alReloj(ratos, t.hora(), false)).append("-").append(alReloj(ratos, t.hora() + plan.horas.get(t.tarea()), true)).append(" persona ").append(t.quien()).append(": ").append(t.tarea()).append("\n");
    return sale + "acaba en " + alReloj(ratos, r.fin(), true);
}

String haz(String linea) throws IOException {
    if (linea.isBlank()) return "";
    String[] a = linea.strip().split("\\s+");
    switch (a[0]) {
        case "carga":
            plan = new Plan();
            ocupado.clear();
            for (String l : Files.readAllLines(Path.of(a[1]))) haz(l);
            return plan.horas.size() + " tareas, " + plan.horas.values().stream().mapToInt(h -> h).sum() + " horas";
        case "tarea": plan.tarea(a[1], Integer.parseInt(a[2]), List.of(a).subList(3, a.length)); return "";
        case "falta": return plan.falta().isEmpty() ? "nada" : String.join(" ", plan.falta());
        case "ocupado": ocupado.add(new Rato(Integer.parseInt(a[1]), Integer.parseInt(a[2]))); return "";
        case "huecos": {
            var hay = huecos(ocupado, Integer.parseInt(a[1]), Integer.parseInt(a[2]));
            return hay.isEmpty() ? "ninguno" : hay.stream().map(r -> r.desde() + "-" + r.hasta()).collect(Collectors.joining("\n"));
        }
        case "azar": semilla = Long.parseLong(a[1]); return pruebaAzar(Integer.parseInt(a[2]));
    }
    if (!plan.falta().isEmpty()) return "falta definir: " + String.join(" ", plan.falta()); // antes de calcular nada, que se pueda hacer
    var giro = circulo(plan);
    if (!giro.isEmpty()) return "circulo: " + String.join(" <- ", giro) + " <- " + giro.getFirst();
    return switch (a[0]) {
        case "orden" -> String.join(" ", orden(plan));
        case "tandas" -> tandas(plan).stream().map(t -> String.join(" ", t)).collect(Collectors.joining("\n"));
        case "circulo" -> "ninguno";
        case "critica" -> tiempos(plan).total() + " horas: " + String.join(" ", critica(plan));
        case "holgura" -> {
            var x = tiempos(plan);
            yield orden(plan).stream().map(t -> t + " " + x.pronto().get(t) + " " + x.tarde().get(t) + " sobra " + (x.tarde().get(t) - x.pronto().get(t))).collect(Collectors.joining("\n"));
        }
        default -> enTurnos(Integer.parseInt(a[1]), a[0].equals("calendario") ? ocupado : List.of());
    };
}

void main() throws IOException {
    var entra = new BufferedReader(new InputStreamReader(System.in, "UTF-8"));
    for (String linea; (linea = entra.readLine()) != null; ) {
        String sale = haz(linea);
        if (!sale.isEmpty()) IO.println(sale);
    }
}
