// @mostrar
int salas(int[][] reuniones) {
    var empiezan = Arrays.stream(reuniones).mapToInt(r -> r[0]).sorted().toArray();
    var acaban = Arrays.stream(reuniones).mapToInt(r -> r[1]).sorted().toArray(); // cada lista por su lado
    int hacenFalta = 0, libre = 0;
    for (int hora : empiezan) {
        if (hora >= acaban[libre]) libre++; // una ya ha acabado: se usa su sala
        else hacenFalta++; // todas ocupadas: una más
    }
    return hacenFalta;
}
// @fin

void main() {
    IO.println(salas(new int[][]{{9, 12}, {9, 10}, {10, 11}, {11, 13}, {11, 12}}));
}
