import java.util.Scanner;

class Factorial {
    // @mostrar
    static long factorial(int n) {
        if (n == 0) {
            return 1;
        }
        return n * factorial(n - 1);
    }
    // @fin

    // Cada línea de la entrada trae un número
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        while (entrada.hasNextInt()) {
            System.out.println(factorial(entrada.nextInt()));
        }
    }
}
