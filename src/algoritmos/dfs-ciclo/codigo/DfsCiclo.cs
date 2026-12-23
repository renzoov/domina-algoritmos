int[][] g = [[1], [2, 3], [4], [4], [1]];
int[][] h = [[1], [2, 3], [4], [4], []];
Console.WriteLine(HayCiclo(g) ? "si" : "no");
Console.WriteLine(HayCiclo(h) ? "si" : "no");

// @mostrar
static bool HayCiclo(int[][] red)
{
    const int Nuevo = 0, EnMarcha = 1, Terminado = 2;
    var estado = new int[red.Length]; // todos empiezan en Nuevo
    bool Baja(int nodo)
    {
        estado[nodo] = EnMarcha;
        foreach (int v in red[nodo])
        {
            if (estado[v] == EnMarcha) return true; // está en el camino que nos trajo aquí
            if (estado[v] == Nuevo && Baja(v)) return true;
        }
        estado[nodo] = Terminado;
        return false;
    }
    for (int n = 0; n < red.Length; n++)
    {
        if (estado[n] == Nuevo && Baja(n)) return true;
    }
    return false;
}
// @fin
