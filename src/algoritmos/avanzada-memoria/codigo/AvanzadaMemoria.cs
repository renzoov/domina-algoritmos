int[][] cs = [[1, 1], [3, 4], [4, 5], [5, 7]];
Console.WriteLine(Mochila(cs, 7));
Console.WriteLine(Comun("GASTO", "GATOS"));

// @mostrar
static int Mochila(int[][] cajas, int caben) // una sola fila
{
    var d = new int[caben + 1];
    foreach (var caja in cajas)
    {
        int kilos = caja[0], valor = caja[1];
        for (int c = caben; c >= kilos; c--) // de derecha a izquierda
        {
            d[c] = Math.Max(d[c], valor + d[c - kilos]);
        }
    }
    return d[caben];
}

static int Comun(string a, string b) // dos filas: la de arriba y la que se escribe
{
    var arriba = new int[b.Length + 1];
    foreach (char x in a)
    {
        var fila = new int[b.Length + 1];
        for (int c = 1; c <= b.Length; c++)
        {
            fila[c] = x == b[c - 1] ? arriba[c - 1] + 1 : Math.Max(arriba[c], fila[c - 1]);
        }
        arriba = fila;
    }
    return arriba[b.Length];
}
// @fin
