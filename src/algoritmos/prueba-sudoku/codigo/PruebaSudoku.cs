int[][] t = [[1, 0, 0, 0], [0, 0, 3, 0], [0, 4, 0, 0], [0, 0, 0, 2]];
Console.WriteLine(string.Join(" ", Sudoku(t)));

// @mostrar
static IEnumerable<string> Sudoku(int[][] t) // 0 = vacía
{
    int n = t.Length, lado = (int)Math.Sqrt(n); // 2 en el de 4 × 4, 3 en el de 9 × 9
    bool Cabe(int f, int c, int x)
    {
        for (int i = 0; i < n; i++)
        {
            int cuadro = t[f - f % lado + i / lado][c - c % lado + i % lado];
            if (t[f][i] == x || t[i][c] == x || cuadro == x) return false;
        }
        return true;
    }
    bool Rellenar(int casilla)
    {
        if (casilla == n * n) return true; // tablero lleno
        var (f, c) = Math.DivRem(casilla, n);
        if (t[f][c] != 0) return Rellenar(casilla + 1); // ya venía puesta
        for (int x = 1; x <= n; x++)
        {
            if (!Cabe(f, c, x)) continue;
            t[f][c] = x; // elegir
            if (Rellenar(casilla + 1)) return true; // seguir
            t[f][c] = 0; // deshacer
        }
        return false;
    }
    Rellenar(0);
    return t.Select(fila => string.Concat(fila));
}
// @fin
