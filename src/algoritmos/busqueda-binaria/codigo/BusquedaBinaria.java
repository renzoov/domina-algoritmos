import java.util.Arrays;
import java.util.Scanner;

class BusquedaBinaria {
    // @mostrar
    static int busquedaBinaria(int[] lista, int objetivo) {
        int izquierda = 0, derecha = lista.length - 1; // @paso inicio
        while (izquierda <= derecha) {
            int medio = izquierda + (derecha - izquierda) / 2; // @paso medio
            if (lista[medio] == objetivo) { // @paso comparar
                return medio; // @paso encontrado
            }
            if (lista[medio] < objetivo) {
                izquierda = medio + 1; // @paso subir
            } else {
                derecha = medio - 1; // @paso bajar
            }
        }
        return -1; // @paso noesta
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
            System.out.println(busquedaBinaria(lista, numeros[0]));
        }
    }
}
