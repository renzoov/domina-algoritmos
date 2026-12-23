import java.util.Arrays;
import java.util.Scanner;

class Mayor {
    // @mostrar
    static int mayor(int[] lista) {
        int candidato = lista[0];
        for (int numero : lista) {
            if (numero > candidato) {
                candidato = numero;
            }
        }
        return candidato;
    }
    // @fin

    // Cada línea de la entrada trae una lista
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextLine()) {
            String linea = entrada.nextLine().trim();
            if (linea.isEmpty()) continue;
            System.out.println(mayor(Arrays.stream(linea.split("\\s+")).mapToInt(Integer::parseInt).toArray()));
        }
    }
}
