import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;
import java.util.stream.Collectors;

class Espiral {
    // @mostrar
    static List<Integer> espiral(int[][] matriz) {
        List<Integer> resultado = new ArrayList<>();
        int arriba = 0;
        int abajo = matriz.length - 1;
        int izquierda = 0;
        int derecha = matriz[0].length - 1;
        while (arriba <= abajo && izquierda <= derecha) {
            for (int c = izquierda; c <= derecha; c++) resultado.add(matriz[arriba][c]);
            arriba++;
            for (int f = arriba; f <= abajo; f++) resultado.add(matriz[f][derecha]);
            derecha--;
            if (arriba <= abajo) {
                for (int c = derecha; c >= izquierda; c--) resultado.add(matriz[abajo][c]);
                abajo--;
            }
            if (izquierda <= derecha) {
                for (int f = abajo; f >= arriba; f--) resultado.add(matriz[f][izquierda]);
                izquierda++;
            }
        }
        return resultado;
    }
    // @fin

    // Cada línea trae las filas, las columnas y los números de la matriz
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextInt()) {
            int[][] matriz = new int[entrada.nextInt()][entrada.nextInt()];
            for (int[] fila : matriz) for (int c = 0; c < fila.length; c++) fila[c] = entrada.nextInt();
            System.out.println(espiral(matriz).stream().map(String::valueOf).collect(Collectors.joining(" ")));
        }
    }
}
