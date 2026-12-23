// @mostrar
class ColaIndexada {
    int[] m, pos, pri; // montículo de tareas, dónde está cada una y su prioridad
    int cuantas = 0;

    ColaIndexada(int n) { // tareas de la 0 a la n - 1
        m = new int[n];
        pos = new int[n];
        pri = new int[n];
        Arrays.fill(pos, -1);
    }

    void pon(int t, int p) { // añade, o cambia si ya estaba
        pri[t] = p;
        if (pos[t] == -1) {
            pos[t] = cuantas;
            m[cuantas++] = t;
        }
        sube(pos[t]); // solo una de las dos hará algo
        baja(pos[t]);
    }

    int saca() {
        int t = m[0];
        cambia(0, --cuantas);
        pos[t] = -1;
        baja(0);
        return t;
    }

    void cambia(int i, int j) { // el único sitio que toca pos
        int t = m[i];
        m[i] = m[j];
        m[j] = t;
        pos[m[i]] = i;
        pos[m[j]] = j;
    }

    boolean menor(int i, int j) { return pri[m[i]] < pri[m[j]]; }

    void sube(int i) {
        for (; i > 0 && menor(i, (i - 1) / 2); i = (i - 1) / 2) cambia(i, (i - 1) / 2);
    }

    void baja(int i) {
        for (int h = 2 * i + 1; h < cuantas; h = 2 * i + 1) {
            if (h + 1 < cuantas && menor(h + 1, h)) h++;
            if (!menor(h, i)) return;
            cambia(i, h);
            i = h;
        }
    }
}
// @fin

void main() {
    var q = new ColaIndexada(3);
    q.pon(0, 50);
    q.pon(1, 20);
    q.pon(2, 30);
    q.pon(0, 10);
    IO.println(q.saca());
    IO.println(q.saca());
    IO.println(q.saca());
}
