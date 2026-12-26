var claves = Enumerable.Range(0, 1000).Select(i => $"clave{i}").ToArray();
var anillo = new Anillo();
foreach (string s in new[] { "A", "B", "C", "D" }) anillo.Llega(s);
var antes = claves.Select(anillo.DeQuien).ToArray();
anillo.Llega("E");
int conResto = claves.Count(c => Anillo.Mezcla(c) % 4 != Anillo.Mezcla(c) % 5);
int conAnillo = claves.Where((c, i) => anillo.DeQuien(c) != antes[i]).Count();
Console.WriteLine($"{conResto} {conAnillo}");

// @mostrar
class Anillo(int copias = 100)
{
    readonly SortedList<long, string> puntos = []; // de sitio a servidor, en orden

    public static long Mezcla(string texto) // un hash de 31 bits, bien revuelto
    {
        long h = 2026;
        foreach (char letra in texto) h = (h * 48271 + letra) % 2147483647;
        for (int i = 0; i < 3; i++) h = (h ^ (h >> 15)) * 48271 % 2147483647;
        return h;
    }

    public void Llega(string servidor)
    {
        for (int i = 0; i < copias; i++) puntos[Mezcla($"{servidor}#{i}")] = servidor; // en muchos sitios
    }

    public string DeQuien(string clave) // el primer punto siguiendo el círculo
    {
        long h = Mezcla(clave);
        int a = 0, b = puntos.Count;
        while (a < b)
        {
            int m = (a + b) / 2;
            if (puntos.GetKeyAtIndex(m) < h) a = m + 1;
            else b = m;
        }
        return puntos.GetValueAtIndex(a % puntos.Count);
    }
}
// @fin
