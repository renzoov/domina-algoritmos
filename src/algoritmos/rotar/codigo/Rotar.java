import java.util.Arrays;
import java.util.Scanner;
import java.util.stream.Collectors;

class Rotar {
    // @mostrar
    static void rotar(int[] lista, int k) {
        int n = lista.length;
        if (n == 0) return;
        k = k % n;
        if (k == 0) return;
        invertir(lista, 0, n - 1);
        invertir(lista, 0, k - 1);
        invertir(lista, k, n - 1);
    }

    static void invertir(int[] lista, int desde, int hasta) {
        while (desde < hasta) {
            int guardado = lista[desde];
            lista[desde] = lista[hasta];
            lista[hasta] = guardado;
            desde++;
            hasta--;
        }
    }
    // @fin

    // Cada línea trae cuántos lugares se rota y, después, la lista
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextLine()) {
            int[] numeros = Arrays.stream(entrada.nextLine().trim().split("\\s+")).mapToInt(Integer::parseInt).toArray();
            int[] lista = Arrays.copyOfRange(numeros, 1, numeros.length);
            rotar(lista, numeros[0]);
            System.out.println(Arrays.stream(lista).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
        }
    }
}
