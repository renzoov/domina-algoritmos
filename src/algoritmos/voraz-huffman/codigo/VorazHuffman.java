// @mostrar
record Grupo(int n, List<Integer> letras) {}

String[] huffman(int[] veces) {
    var codigos = new String[veces.length];
    var grupos = new PriorityQueue<Grupo>(Comparator.comparingInt(Grupo::n));
    for (int i = 0; i < veces.length; i++) { // cada letra, un grupo
        codigos[i] = "";
        grupos.add(new Grupo(veces[i], List.of(i)));
    }
    while (grupos.size() > 1) {
        Grupo izq = grupos.poll(), der = grupos.poll(); // los dos más pequeños
        for (int i : izq.letras()) codigos[i] = "0" + codigos[i];
        for (int i : der.letras()) codigos[i] = "1" + codigos[i];
        var juntas = new ArrayList<>(izq.letras());
        juntas.addAll(der.letras());
        grupos.add(new Grupo(izq.n() + der.n(), juntas));
    }
    return codigos;
}
// @fin

void main() {
    var xs = new int[]{45, 13, 12, 16, 9, 5};
    IO.println(String.join(" ", huffman(xs)));
}
