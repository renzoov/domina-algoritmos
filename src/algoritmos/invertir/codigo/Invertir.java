import java.util.Arrays;
import java.util.Scanner;
import java.util.stream.Collectors;

class Invertir {
    // @mostrar
    static void invertir(int[] lista) {
        int izquierda = 0;
        int derecha = lista.length - 1;
        while (izquierda < derecha) {
            int guardado = lista[izquierda];
            lista[izquierda] = lista[derecha];
            lista[derecha] = guardado;
            izquierda++;
            derecha--;
        }
    }
    // @fin

    // Cada línea de la entrada trae una lista
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextLine()) {
            String linea = entrada.nextLine().trim();
            if (linea.isEmpty()) continue;
            int[] lista = Arrays.stream(linea.split("\\s+")).mapToInt(Integer::parseInt).toArray();
            invertir(lista);
            System.out.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
        }
    }
}
