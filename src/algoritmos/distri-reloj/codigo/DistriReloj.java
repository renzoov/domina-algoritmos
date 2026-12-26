// @mostrar
record Suceso(String maquina, String que, String mensaje) {}

List<Integer> horas(List<Suceso> sucesos) {
    var reloj = new HashMap<String, Integer>();
    var enViaje = new HashMap<String, Integer>();
    var sale = new ArrayList<Integer>();
    for (var s : sucesos) {
        int antes = reloj.getOrDefault(s.maquina(), 0);
        if (s.que().equals("recibe")) antes = Math.max(antes, enViaje.get(s.mensaje())); // nunca antes de que lo enviaran
        reloj.put(s.maquina(), antes + 1);
        if (s.que().equals("envia")) enViaje.put(s.mensaje(), antes + 1); // la hora viaja con el mensaje
        sale.add(antes + 1);
    }
    return sale;
}
// @fin

void main() {
    var r = horas(List.of(new Suceso("A", "algo", ""), new Suceso("A", "envia", "m1"), new Suceso("B", "algo", ""),
        new Suceso("B", "recibe", "m1"), new Suceso("C", "algo", ""), new Suceso("B", "envia", "m2"), new Suceso("C", "recibe", "m2")));
    IO.println(String.join(" ", r.stream().map(String::valueOf).toList()));
}
