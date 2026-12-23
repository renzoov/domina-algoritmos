// @mostrar
class Monticulo {
    List<Integer> datos = new ArrayList<>();

    Monticulo(int[] xs) { // ya cumple la regla
        for (int x : xs) datos.add(x);
    }

    int sacar() {
        int menor = datos.get(0), ultimo = datos.removeLast();
        if (!datos.isEmpty()) {
            datos.set(0, ultimo); // el último tapa el hueco
            hundir(0);
        }
        return menor;
    }

    void hundir(int i) {
        int n = datos.size();
        while (2 * i + 1 < n) {
            int h = 2 * i + 1;
            if (h + 1 < n && datos.get(h + 1) < datos.get(h)) h++; // el menor de los dos hijos
            if (datos.get(i) <= datos.get(h)) break;
            Collections.swap(datos, i, h);
            i = h;
        }
    }
}
// @fin

void main() {
    var m = new Monticulo(new int[]{1, 4, 2, 9, 5, 7, 3});
    IO.println(m.sacar());
    IO.println(m.sacar());
    IO.println(m.sacar());
    IO.println(m.datos.stream().map(String::valueOf).collect(Collectors.joining(" ")));
}
