foreach (string texto in new[] { "{[()]}", "([)]", "(()", "f(a[0])" })
    Console.WriteLine(Equilibrado(texto) ? "si" : "no");

// @mostrar
static bool Equilibrado(string texto)
{
    var pareja = new Dictionary<char, char> { [')'] = '(', [']'] = '[', ['}'] = '{' };
    var pila = new Stack<char>();
    foreach (char c in texto)
    {
        if (pareja.ContainsValue(c)) pila.Push(c);
        else if (pareja.TryGetValue(c, out char abre))
        {
            if (pila.Count == 0 || pila.Pop() != abre) return false;
        }
    }
    return pila.Count == 0;
}
// @fin
