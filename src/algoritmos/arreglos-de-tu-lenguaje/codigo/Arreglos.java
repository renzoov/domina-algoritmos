import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

class Arreglos {
    static void muestra(List<Integer> lista) {
        System.out.println(lista.stream().map(String::valueOf).collect(Collectors.joining(" ")));
    }

    public static void main(String[] args) {
        // @mostrar
        List<Integer> lista = new ArrayList<>(List.of(5, 8, 2, 6));
        int ultimo = lista.get(lista.size() - 1);                  // 6
        lista.add(9);                                              // 5 8 2 6 9
        lista.add(1, 7);                                           // 5 7 8 2 6 9
        lista.remove(0);                                           // 7 8 2 6 9
        List<Integer> tramo = new ArrayList<>(lista.subList(1, 4)); // 8 2 6
        List<Integer> copia = new ArrayList<>(lista);
        copia.set(0, 0);                                           // lista no cambia
        // @fin
        System.out.println(ultimo);
        muestra(tramo);
        muestra(lista);
        muestra(copia);
    }
}
