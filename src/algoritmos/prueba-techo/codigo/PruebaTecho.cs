int[][] cs = [[40, 2], [60, 4], [50, 5], [18, 6]];
Console.WriteLine(Mochila(cs, 10));

// @mostrar
static int Mochila(int[][] cajas, int caben) // [valor, kilos], de más a menos valor por kilo
{
    int mejor = 0;
    double Techo(int k, int valor, int quedan) // lo máximo, si se pudieran partir
    {
        for (; k < cajas.Length; k++)
        {
            if (cajas[k][1] > quedan) return valor + (double)cajas[k][0] * quedan / cajas[k][1];
            valor += cajas[k][0];
            quedan -= cajas[k][1];
        }
        return valor;
    }
    void Probar(int k, int valor, int quedan)
    {
        mejor = Math.Max(mejor, valor);
        if (Techo(k, valor, quedan) <= mejor) return; // ni con suerte mejora: se corta
        int v = cajas[k][0], kilos = cajas[k][1];
        if (kilos <= quedan) Probar(k + 1, valor + v, quedan - kilos); // con la caja
        Probar(k + 1, valor, quedan); // sin la caja
    }
    Probar(0, 0, caben);
    return mejor;
}
// @fin
