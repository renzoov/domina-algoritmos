import java.util.Arrays;
import java.util.Scanner;
import java.util.stream.Collectors;

class InsertarYBorrar {
    // @mostrar
    static void insertar(int[] lista, int cantidad, int posicion, int valor) {
        for (int i = cantidad; i > posicion; i--) {
            lista[i] = lista[i - 1];
        }
        lista[posicion] = valor;
    }

    static void borrar(int[] lista, int cantidad, int posicion) {
        for (int i = posicion; i < cantidad - 1; i++) {
            lista[i] = lista[i + 1];
        }
    }
    // @fin

    // Cada línea trae «insertar posición valor lista» o «borrar posición lista»
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextLine()) {
            String[] campos = entrada.nextLine().trim().split("\\s+");
            boolean mete = campos[0].equals("insertar");
            int posicion = Integer.parseInt(campos[1]);
            int[] numeros = Arrays.stream(campos).skip(mete ? 3 : 2).mapToInt(Integer::parseInt).toArray();
            int cantidad = numeros.length;
            int[] lista = Arrays.copyOf(numeros, cantidad + 1);
            if (mete) insertar(lista, cantidad, posicion, Integer.parseInt(campos[2]));
            else borrar(lista, cantidad, posicion);
            System.out.println(Arrays.stream(lista).limit(mete ? cantidad + 1 : cantidad - 1).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
        }
    }
}
