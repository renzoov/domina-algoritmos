int[][] hijos = [[1, 2], [3, 4], [5], [], [], []];
int[] alegria = [3, 9, 4, 2, 3, 8];
Console.WriteLine(Fiesta(hijos, alegria));

// @mostrar
static int Fiesta(int[][] hijos, int[] alegria)
{
    (int Va, int NoVa) Mira(int i) // devuelve dos números: si va i, y si no va
    {
        int va = alegria[i], noVa = 0;
        foreach (int h in hijos[i])
        {
            var abajo = Mira(h);
            va += abajo.NoVa; // si va el jefe, este se queda en casa
            noVa += Math.Max(abajo.Va, abajo.NoVa); // si no, lo que más convenga
        }
        return (va, noVa);
    }
    var todos = Mira(0);
    return Math.Max(todos.Va, todos.NoVa);
}
// @fin
