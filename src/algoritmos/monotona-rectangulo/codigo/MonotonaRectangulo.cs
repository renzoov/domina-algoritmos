Console.WriteLine(Rectangulo([2, 4, 5, 3, 1, 4]));

// @mostrar
static int Rectangulo(int[] barras)
{
    var pila = new Stack<int>(); // posiciones, de más baja a más alta
    int mejor = 0;
    for (int i = 0; i <= barras.Length; i++)
    {
        int h = i < barras.Length ? barras[i] : 0; // el 0 final las saca a todas
        while (pila.Count > 0 && barras[pila.Peek()] >= h)
        {
            int alto = barras[pila.Pop()]; // esta ya no puede seguir a la derecha
            int izq = pila.Count > 0 ? pila.Peek() + 1 : 0; // justo detrás de la más baja anterior
            mejor = Math.Max(mejor, alto * (i - izq));
        }
        pila.Push(i);
    }
    return mejor;
}
// @fin
