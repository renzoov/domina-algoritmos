// @mostrar
class Aplanador implements Iterator<Integer> {
    private final Deque<Iterator<?>> pila = new ArrayDeque<>(); // por dónde va en cada nivel
    private Integer listo; // el siguiente, si ya se ha buscado

    Aplanador(List<?> cosas) { pila.push(cosas.iterator()); }

    public boolean hasNext() {
        while (listo == null && !pila.isEmpty()) {
            if (!pila.peek().hasNext()) {
                pila.pop(); // este nivel se ha acabado
                continue;
            }
            Object cosa = pila.peek().next();
            if (cosa instanceof List<?> xs) pila.push(xs.iterator()); // un nivel más adentro
            else listo = (Integer) cosa;
        }
        return listo != null;
    }

    public Integer next() {
        if (!hasNext()) throw new NoSuchElementException();
        Integer x = listo;
        listo = null;
        return x;
    }
}
// @fin

void main() {
    var it = new Aplanador(List.of(1, List.of(2, List.of(3)), List.of(), 4));
    var sale = new ArrayList<String>();
    while (it.hasNext()) sale.add("" + it.next());
    IO.println(String.join(" ", sale));
}
