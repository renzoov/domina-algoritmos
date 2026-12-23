string[] xs = ["pan", "uva", "sal"];
Console.WriteLine(string.Join(" ", Grupos(xs)));

// @mostrar
static List<string> Grupos(string[] cosas)
{
    List<string> todos = [];
    for (int g = 0; g < 1 << cosas.Length; g++) // de 0 a 2^n - 1
    {
        var dentro = cosas.Where((_, k) => (g >> k & 1) == 1);
        todos.Add(g == 0 ? "nada" : string.Join("+", dentro));
    }
    return todos;
}
// @fin
