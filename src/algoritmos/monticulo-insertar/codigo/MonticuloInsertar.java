// @mostrar
class Monticulo {
    List<Integer> datos = new ArrayList<>();

    void meter(int x) {
        datos.add(x); // al final, para no dejar huecos
        int i = datos.size() - 1;
        while (i > 0) {
            int padre = (i - 1) / 2;
            if (datos.get(padre) <= datos.get(i)) break; // ya está en su sitio
            Collections.swap(datos, i, padre);
            i = padre;
        }
    }
}
// @fin

void main() {
    var m = new Monticulo();
    m.meter(5);
    m.meter(9);
    m.meter(4);
    m.meter(1);
    m.meter(2);
    IO.println(m.datos.stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
