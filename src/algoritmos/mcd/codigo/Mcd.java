import java.util.Scanner;

class Mcd {
    // @mostrar
    static int mcd(int a, int b) {
        while (b != 0) {
            int resto = a % b;
            a = b;
            b = resto;
        }
        return a;
    }
    // @fin

    // Cada línea de la entrada trae dos números
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextInt()) {
            System.out.println(mcd(entrada.nextInt(), entrada.nextInt()));
        }
    }
}
