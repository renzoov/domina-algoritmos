int[][] g = [[1, 2], [3, 4], [5], [], [], []];
var t = new Tiempos(g);
Console.WriteLine(t.Dentro(1, 4) ? "si" : "no");
Console.WriteLine(t.Dentro(2, 4) ? "si" : "no");
Console.WriteLine(t.Dentro(0, 5) ? "si" : "no");

// @mostrar
class Tiempos
{
    readonly int[] entra, sale;
    int reloj = 0;

    public Tiempos(int[][] red)
    {
        entra = new int[red.Length];
        sale = new int[red.Length];
        Baja(red, 0);
    }

    void Baja(int[][] red, int nodo)
    {
        entra[nodo] = ++reloj; // al llegar
        foreach (int v in red[nodo])
        {
            if (entra[v] == 0) Baja(red, v);
        }
        sale[nodo] = ++reloj; // al irse
    }

    // ¿b cuelga de a?
    public bool Dentro(int a, int b) => entra[a] < entra[b] && sale[b] < sale[a];
}
// @fin
