Console.WriteLine(Ganancia([3, 5, 1, 4, 6, 2, 7]));

// @mostrar
static int Ganancia(int[] precios)
{
    const int nunca = int.MinValue / 2; // la mitad: sumarle o restarle un precio no se desborda
    var (tengo, vendo, libre) = (nunca, nunca, 0);
    foreach (int p in precios)
        (tengo, vendo, libre) = (
            Math.Max(tengo, libre - p), // la tenía, o la compro hoy
            tengo + p, // la vendo hoy
            Math.Max(libre, vendo)); // sigo sin nada, o descanso tras vender ayer
    return Math.Max(vendo, libre);
}
// @fin
