var estados = Compila("ab|*c.");
for (int i = 0; i < estados.Count; i++)
    Console.WriteLine($"{i} {estados[i].Letra} {estados[i].A?.ToString() ?? "-"} {estados[i].B?.ToString() ?? "-"}");

// @mostrar
static List<Estado> Compila(string posfija)
{
    var es = new List<Estado>();
    var pila = new Stack<(int Ini, int Fin)>();
    int Nuevo(char letra = '-') { es.Add(new Estado { Letra = letra }); return es.Count - 1; }
    foreach (char c in posfija)
    {
        if (c == '.') // una detrás de otra
        {
            var (y, x) = (pila.Pop(), pila.Pop());
            es[x.Fin].A = y.Ini;
            pila.Push((x.Ini, y.Fin));
        }
        else if (c == '|') // una u otra
        {
            var (y, x) = (pila.Pop(), pila.Pop());
            int i = Nuevo(), f = Nuevo();
            (es[i].A, es[i].B) = (x.Ini, y.Ini);
            es[x.Fin].A = es[y.Fin].A = f;
            pila.Push((i, f));
        }
        else if (c == '*') // cero o más veces
        {
            var x = pila.Pop();
            int i = Nuevo(), f = Nuevo();
            (es[i].A, es[i].B) = (x.Ini, f);
            es[x.Fin].A = i; // la vuelta
            pila.Push((i, f));
        }
        else // una letra
        {
            int i = Nuevo(c), f = Nuevo();
            es[i].A = f;
            pila.Push((i, f));
        }
    }
    return es;
}

class Estado // su letra y hasta dos salidas
{
    public char Letra;
    public int? A, B;
}
// @fin
