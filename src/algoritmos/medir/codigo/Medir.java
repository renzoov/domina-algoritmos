class Medir {
    // @mostrar
    static double medir(Runnable tarea, int veces) {
        long mejor = Long.MAX_VALUE;
        for (int i = 0; i < veces; i++) {
            long inicio = System.nanoTime();
            tarea.run();
            mejor = Math.min(mejor, System.nanoTime() - inicio);
        }
        return mejor / 1_000_000.0;
    }
    // @fin

    static long total = 0;

    public static void main(String[] args) {
        double tiempo = medir(() -> { for (int i = 0; i < 100_000; i++) total += i; }, 5);
        System.out.println(tiempo >= 0 && tiempo < 10_000 ? "medido" : "error");
    }
}
