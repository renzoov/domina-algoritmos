string[] mapa = ["0000011", "0110001", "0100100", "0000100", "1000000"];
Console.WriteLine($"{Islas(mapa, false)} {Islas(mapa, true)}");

// @mostrar
static int Islas(string[] mapa, bool soloInteriores)
{
    var m = mapa.Select(fila => fila.ToCharArray()).ToArray(); // una copia: se va a borrar
    int alto = m.Length, ancho = m[0].Length, cuantas = 0;
    void Hunde(int f, int c)
    {
        if (f < 0 || c < 0 || f == alto || c == ancho || m[f][c] != '1') return;
        m[f][c] = '0';
        foreach (var (df, dc) in new[] { (1, 0), (-1, 0), (0, 1), (0, -1) }) Hunde(f + df, c + dc);
    }
    if (soloInteriores) // primero, fuera las que tocan el borde
    {
        for (int f = 0; f < alto; f++) { Hunde(f, 0); Hunde(f, ancho - 1); }
        for (int c = 0; c < ancho; c++) { Hunde(0, c); Hunde(alto - 1, c); }
    }
    for (int f = 0; f < alto; f++)
        for (int c = 0; c < ancho; c++)
            if (m[f][c] == '1') // una que no se había visto
            {
                cuantas++;
                Hunde(f, c);
            }
    return cuantas;
}
// @fin
