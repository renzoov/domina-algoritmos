Console.WriteLine(KEsimo([[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8));

// @mostrar
static int KEsimo(int[][] m, int k)
{
    int n = m.Length;
    int Cuantos(int x) // cuántos hay menores o iguales que x
    {
        int f = n - 1, c = 0, total = 0; // desde la esquina de abajo a la izquierda
        while (f >= 0 && c < n)
        {
            if (m[f][c] <= x)
            {
                total += f + 1; // toda la columna, de f hacia arriba
                c++;
            }
            else f--;
        }
        return total;
    }
    int desde = m[0][0], hasta = m[^1][^1];
    while (desde < hasta)
    {
        int medio = desde + (hasta - desde) / 2; // hacia abajo también con negativos
        if (Cuantos(medio) >= k) hasta = medio;
        else desde = medio + 1;
    }
    return desde;
}
// @fin
