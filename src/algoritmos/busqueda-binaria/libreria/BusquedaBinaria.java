import java.util.Arrays;
import java.util.Scanner;

class BusquedaBinaria {
    // @mostrar
    static int buscar(int[] lista, int objetivo) {
        int i = Arrays.binarySearch(lista, objetivo);
        return i >= 0 ? i : -1; // negativo: no está
    }
    // @fin

    // Cada línea de la entrada trae el número que se busca y, después, la lista ordenada
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextLine()) {
            String linea = entrada.nextLine().trim();
            if (linea.isEmpty()) continue;
            int[] numeros = Arrays.stream(linea.split("\\s+")).mapToInt(Integer::parseInt).toArray();
            int[] lista = Arrays.copyOfRange(numeros, 1, numeros.length);
            System.out.println(buscar(lista, numeros[0]));
        }
    }
}
