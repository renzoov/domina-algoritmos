import java.util.NoSuchElementException;
import java.util.Scanner;

class Programa {
    // Cada línea trae números para agregar y guiones para quitar el último. Muestra cantidad/capacidad y la lista
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextLine()) {
            ListaDinamica lista = new ListaDinamica();
            for (String campo : entrada.nextLine().trim().split("\\s+")) {
                if (campo.equals("-")) lista.quitar();
                else lista.agregar(Integer.parseInt(campo));
            }
            StringBuilder texto = new StringBuilder(lista.cantidad + "/" + lista.datos.length + ":");
            for (int i = 0; i < lista.cantidad; i++) texto.append(" ").append(lista.datos[i]);
            System.out.println(texto);
        }
    }
}

// @mostrar
class ListaDinamica {
    int[] datos = new int[1];
    int cantidad = 0;

    void agregar(int valor) {
        if (cantidad == datos.length) {
            mudar(datos.length * 2);
        }
        datos[cantidad] = valor;
        cantidad++;
    }

    int quitar() {
        if (cantidad == 0) throw new NoSuchElementException("la lista está vacía");
        cantidad--;
        int valor = datos[cantidad];
        if (cantidad > 0 && cantidad == datos.length / 4) {
            mudar(datos.length / 2);
        }
        return valor;
    }

    private void mudar(int capacidad) {
        int[] nuevos = new int[capacidad];
        for (int i = 0; i < cantidad; i++) {
            nuevos[i] = datos[i];
        }
        datos = nuevos;
    }
}
// @fin
