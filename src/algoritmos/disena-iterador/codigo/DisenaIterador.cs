object[] cosas = [1, new object[] { 2, new object[] { 3 } }, Array.Empty<object>(), 4];
var it = new Aplanador(cosas);
var sale = new List<int>();
while (it.HayMas()) sale.Add(it.Siguiente());
Console.WriteLine(string.Join(" ", sale));

// @mostrar
class Aplanador
{
    readonly Stack<IEnumerator<object>> pila = new(); // por dónde va en cada nivel
    int? listo; // el siguiente, si ya se ha buscado

    public Aplanador(IEnumerable<object> cosas) => pila.Push(cosas.GetEnumerator());

    public bool HayMas()
    {
        while (listo == null && pila.Count > 0)
        {
            if (!pila.Peek().MoveNext()) pila.Pop(); // este nivel se ha acabado
            else if (pila.Peek().Current is IEnumerable<object> xs) pila.Push(xs.GetEnumerator()); // un nivel más adentro
            else listo = (int)pila.Peek().Current;
        }
        return listo != null;
    }

    public int Siguiente()
    {
        if (!HayMas()) throw new InvalidOperationException("no quedan");
        int x = listo!.Value;
        listo = null;
        return x;
    }
}
// @fin
