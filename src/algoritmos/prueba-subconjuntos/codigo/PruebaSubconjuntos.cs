string[] xs = ["pan", "uva", "sal"];
Console.WriteLine(string.Join(" ", Bolsas(xs)));

// @mostrar
static List<string> Bolsas(string[] cosas)
{
    List<string> halladas = [], bolsa = [];
    void Decidir(int k)
    {
        if (k == cosas.Length) // todo decidido
        {
            halladas.Add(bolsa.Count == 0 ? "nada" : string.Join("+", bolsa));
            return;
        }
        bolsa.Add(cosas[k]); // sí lo llevo
        Decidir(k + 1);
        bolsa.RemoveAt(bolsa.Count - 1); // deshacer
        Decidir(k + 1); // no lo llevo
    }
    Decidir(0);
    return halladas;
}
// @fin
