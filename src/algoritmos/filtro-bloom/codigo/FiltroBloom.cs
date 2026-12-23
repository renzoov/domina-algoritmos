var f = new FiltroBloom(16);
f.Agrega("sol");
f.Agrega("mar");
Console.WriteLine(f.Quiza("sol") ? "si" : "no");
Console.WriteLine(f.Quiza("luz") ? "si" : "no");
Console.WriteLine(f.Quiza("rio") ? "si" : "no");

// @mostrar
class FiltroBloom(int m)
{
    readonly bool[] bits = new bool[m];

    IEnumerable<int> Casillas(string s)
    {
        foreach (int k in (int[])[31, 37, 41]) // tres funciones hash
        {
            int h = 0;
            foreach (char letra in s) h = (h * k + letra) % 1_000_003;
            yield return h % bits.Length;
        }
    }

    public void Agrega(string s)
    {
        foreach (int i in Casillas(s)) bits[i] = true;
    }

    public bool Quiza(string s) => Casillas(s).All(i => bits[i]); // false es seguro
}
// @fin
