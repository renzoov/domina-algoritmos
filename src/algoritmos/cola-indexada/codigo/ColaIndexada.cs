var q = new ColaIndexada(3);
q.Pon(0, 50);
q.Pon(1, 20);
q.Pon(2, 30);
q.Pon(0, 10);
Console.WriteLine(q.Saca());
Console.WriteLine(q.Saca());
Console.WriteLine(q.Saca());

// @mostrar
class ColaIndexada(int n) // tareas de la 0 a la n - 1
{
    readonly List<int> m = []; // montículo de tareas
    readonly int[] pos = [.. Enumerable.Repeat(-1, n)]; // dónde está cada una
    readonly int[] pri = new int[n];

    public void Pon(int t, int p) // añade, o cambia si ya estaba
    {
        pri[t] = p;
        if (pos[t] == -1)
        {
            pos[t] = m.Count;
            m.Add(t);
        }
        Sube(pos[t]); // solo una de las dos hará algo
        Baja(pos[t]);
    }

    public int Saca()
    {
        int t = m[0];
        Cambia(0, m.Count - 1);
        m.RemoveAt(m.Count - 1);
        pos[t] = -1;
        Baja(0);
        return t;
    }

    void Cambia(int i, int j) // el único sitio que toca pos
    {
        (m[i], m[j]) = (m[j], m[i]);
        pos[m[i]] = i;
        pos[m[j]] = j;
    }

    bool Menor(int i, int j) => pri[m[i]] < pri[m[j]];

    void Sube(int i)
    {
        for (; i > 0 && Menor(i, (i - 1) / 2); i = (i - 1) / 2) Cambia(i, (i - 1) / 2);
    }

    void Baja(int i)
    {
        for (int h = 2 * i + 1; h < m.Count; h = 2 * i + 1)
        {
            if (h + 1 < m.Count && Menor(h + 1, h)) h++;
            if (!Menor(h, i)) return;
            Cambia(i, h);
            i = h;
        }
    }
}
// @fin
