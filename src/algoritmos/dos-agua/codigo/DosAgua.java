// @mostrar
int masAgua(int[] paredes) {
    int i = 0, j = paredes.length - 1, mejor = 0;
    while (i < j) {
        int baja = Math.min(paredes[i], paredes[j]); // el agua llega a la más baja
        mejor = Math.max(mejor, baja * (j - i));
        if (paredes[i] < paredes[j]) i++; // la baja ya no puede dar más
        else j--;
    }
    return mejor;
}
// @fin

void main() {
    IO.println(masAgua(new int[]{3, 7, 2, 5, 4, 6, 1}));
}
