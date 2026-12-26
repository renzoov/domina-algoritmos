int[][] notas = [[5, 4, 1, 0, 0], [1, 0, 5, 0, 4], [5, 5, 0, 3, 1], [0, 1, 4, 2, 5]];
var (otro, pelicula) = Recomienda(notas, 0);
Console.WriteLine($"{otro} {(int)(Parecido(notas[0], notas[otro]) * 100)} {pelicula}");

// @mostrar
static double Producto(int[] a, int[] b) => a.Zip(b, (x, y) => x * y).Sum();

static double Parecido(int[] a, int[] b) => // 1: mismos gustos; 0: nada en común
    Producto(a, b) / Math.Sqrt(Producto(a, a) * Producto(b, b));

static (int Otro, int Pelicula) Recomienda(int[][] notas, int yo)
{
    int otro = Enumerable.Range(0, notas.Length).Where(u => u != yo).MaxBy(u => Parecido(notas[yo], notas[u]));
    var nuevas = Enumerable.Range(0, notas[yo].Length).Where(p => notas[yo][p] == 0); // las que no he visto
    return (otro, nuevas.MaxBy(p => notas[otro][p]));
}
// @fin
