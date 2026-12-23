// @mostrar
int[] empareja(int[][] sabe, int tareas) {
    var dueno = new int[tareas]; // quién hace cada tarea
    Arrays.fill(dueno, -1);
    for (int persona = 0; persona < sabe.length; persona++) {
        coloca(sabe, dueno, persona, new boolean[tareas]);
    }
    return dueno;
}

boolean coloca(int[][] sabe, int[] dueno, int persona, boolean[] vistas) {
    for (int t : sabe[persona]) {
        if (vistas[t]) continue;
        vistas[t] = true;
        // libre, o quien la tiene puede cambiarse a otra
        if (dueno[t] == -1 || coloca(sabe, dueno, dueno[t], vistas)) {
            dueno[t] = persona;
            return true;
        }
    }
    return false;
}
// @fin

void main() {
    int[][] g = {{0, 1}, {0}, {1, 2, 3}, {2}};
    IO.println(Arrays.stream(empareja(g, 4)).mapToObj(String::valueOf).collect(Collectors.joining(" ")));
}
