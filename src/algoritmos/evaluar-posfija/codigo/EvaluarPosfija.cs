Console.WriteLine(Evaluar("3 4 2 * +"));
Console.WriteLine(Evaluar("8 2 - 3 /"));

// @mostrar
static int Evaluar(string expresion)
{
    var pila = new Stack<int>();
    foreach (string pieza in expresion.Split(' '))
    {
        if (int.TryParse(pieza, out int numero))
        {
            pila.Push(numero);
            continue;
        }
        int b = pila.Pop(); // el de arriba es el segundo
        int a = pila.Pop();
        pila.Push(pieza switch
        {
            "+" => a + b,
            "-" => a - b,
            "*" => a * b,
            _ => a / b,
        });
    }
    return pila.Pop();
}
// @fin
