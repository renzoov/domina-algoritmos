Console.WriteLine(string.Join(" ", UnBit(42, 3)));
Console.WriteLine(string.Join(" ", UnBit(42, 2)));

// @mostrar
static int[] UnBit(int x, int p) =>
[
    (x >> p) & 1,  // consultar: 0 o 1
    x | (1 << p),  // encender
    x & ~(1 << p), // apagar
    x ^ (1 << p),  // cambiar
];
// @fin
