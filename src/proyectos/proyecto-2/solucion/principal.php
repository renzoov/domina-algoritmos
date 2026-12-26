<?php
// Visualizador de ordenamientos: solución.

// @parte dibuja
function dibuja(array $xs): string {
    $ancho = max(array_map(strlen(...), $xs));
    $fila = fn(array $ys) => rtrim(implode(' ', array_map(fn($y) => str_pad($y, $ancho, ' ', STR_PAD_LEFT), $ys)));
    $filas = [];
    for ($alto = max($xs); $alto > 0; $alto--) { // de arriba abajo
        $filas[] = $fila(array_map(fn($x) => $x >= $alto ? '#' : ' ', $xs));
    }
    $filas[] = $fila($xs);
    return implode("\n", $filas);
}
// @fin

// @parte registro
// Un arreglo que apunta todo lo que le hacen
class Registro {
    public array $pasos = [];
    public int $comparaciones = 0;
    public int $cambios = 0;
    function __construct(public array $xs) {}

    function menor(int $i, int $j): bool {
        $this->comparaciones++;
        $this->pasos[] = "compara $i $j";
        return $this->xs[$i] < $this->xs[$j];
    }

    function cambia(int $i, int $j): void {
        $this->cambios++;
        $this->pasos[] = "cambia $i $j";
        [$this->xs[$i], $this->xs[$j]] = [$this->xs[$j], $this->xs[$i]];
    }

    function pon(int $i, int $x): void {
        $this->cambios++;
        $this->pasos[] = "pon $i $x";
        $this->xs[$i] = $x;
    }

    function totales(): string { return "comparaciones $this->comparaciones cambios $this->cambios"; }
}
// @fin

// @parte sencillos
function burbuja(Registro $r): void {
    for ($fin = count($r->xs) - 1; $fin > 0; $fin--) {
        $hubo = false;
        for ($i = 0; $i < $fin; $i++) {
            if ($r->menor($i + 1, $i)) {
                $r->cambia($i, $i + 1);
                $hubo = true;
            }
        }
        if (!$hubo) return; // una pasada sin cambios: ya está
    }
}

function seleccion(Registro $r): void {
    $n = count($r->xs);
    for ($i = 0; $i < $n - 1; $i++) {
        $m = $i;
        for ($j = $i + 1; $j < $n; $j++) if ($r->menor($j, $m)) $m = $j;
        if ($m !== $i) $r->cambia($i, $m);
    }
}

function insercion(Registro $r, int $salto = 1): void {
    for ($i = $salto; $i < count($r->xs); $i++) {
        for ($j = $i; $j >= $salto && $r->menor($j, $j - $salto); $j -= $salto) $r->cambia($j - $salto, $j);
    }
}

function shell(Registro $r): void {
    for ($salto = count($r->xs) >> 1; $salto > 0; $salto >>= 1) insercion($r, $salto);
}
// @fin

// @parte rapidos
function mezcla(Registro $r, int $a = 0, ?int $b = null): void {
    $b ??= count($r->xs);
    if ($b - $a < 2) return;
    $m = ($a + $b) >> 1;
    mezcla($r, $a, $m);
    mezcla($r, $m, $b);
    $sale = [];
    $i = $a;
    $j = $m;
    while ($i < $m && $j < $b) $sale[] = $r->menor($j, $i) ? $r->xs[$j++] : $r->xs[$i++]; // si empatan, el de la izquierda: estable
    array_push($sale, ...array_slice($r->xs, $i, $m - $i), ...array_slice($r->xs, $j, $b - $j));
    foreach ($sale as $k => $x) $r->pon($a + $k, $x);
}

function rapido(Registro $r, int $a = 0, ?int $b = null): void {
    $b ??= count($r->xs) - 1;
    if ($a >= $b) return;
    $r->cambia(($a + $b) >> 1, $b); // el pivote, al final
    $frontera = $a;
    for ($i = $a; $i < $b; $i++) {
        if ($r->menor($i, $b)) {
            if ($i !== $frontera) $r->cambia($i, $frontera);
            $frontera++;
        }
    }
    $r->cambia($frontera, $b);
    rapido($r, $a, $frontera - 1);
    rapido($r, $frontera + 1, $b);
}

function baja(Registro $r, int $i, int $n): void {
    while (2 * $i + 1 < $n) {
        $h = 2 * $i + 1;
        if ($h + 1 < $n && $r->menor($h, $h + 1)) $h++; // el hijo mayor
        if (!$r->menor($i, $h)) return;
        $r->cambia($i, $h);
        $i = $h;
    }
}

function monticulo(Registro $r): void {
    $n = count($r->xs);
    for ($i = ($n >> 1) - 1; $i >= 0; $i--) baja($r, $i, $n);
    for ($fin = $n - 1; $fin > 0; $fin--) {
        $r->cambia(0, $fin);
        baja($r, 0, $fin);
    }
}
// @fin

const SIETE = ['burbuja', 'seleccion', 'insercion', 'shell', 'mezcla', 'rapido', 'monticulo'];

// @parte ordena
function ordena(string $nombre, array $xs): Registro {
    $r = new Registro($xs);
    $nombre($r); // en PHP, el nombre de una función basta para llamarla
    return $r;
}

function ordenOrdena(array $args): string {
    $xs = array_map(intval(...), array_slice($args, 1));
    $r = ordena($args[0], $xs);
    return implode("\n", ['datos ' . implode(' ', $xs), ...$r->pasos, 'final ' . implode(' ', $r->xs), $r->totales()]);
}
// @fin

// @parte datos
function azar(int &$s, int $tope): int {
    $s = $s * 48271 % 2147483647;
    return $s % $tope;
}

function datos(string $tipo, int $s, int $n): array {
    $xs = range(1, $n);
    if ($tipo === 'reves') return array_reverse($xs);
    if ($tipo !== 'casi') {
        foreach ($xs as $i => $_) $xs[$i] = azar($s, $tipo === 'azar' ? $n : 3) + 1;
        return $xs;
    }
    for ($vez = 0; $vez <= intdiv($n, 20); $vez++) { // casi ordenados: unos pocos vecinos cambiados
        $i = azar($s, $n - 1);
        [$xs[$i], $xs[$i + 1]] = [$xs[$i + 1], $xs[$i]];
    }
    return $xs;
}

function compara(string $tipo, int $s, int $n): string {
    $xs = datos($tipo, $s, $n);
    return implode("\n", array_map(fn($nombre) => "$nombre " . ordena($nombre, $xs)->totales(), SIETE));
}
// @fin

$ordenes = [
    'dibuja' => fn(array $xs) => dibuja(array_map(intval(...), $xs)),
    'ordena' => ordenOrdena(...),
    'cuenta' => fn(array $a) => ordena($a[0], array_map(intval(...), array_slice($a, 1)))->totales(),
    'datos' => fn(array $a) => implode(' ', datos($a[0], (int) $a[1], (int) $a[2])),
    'compara' => fn(array $a) => compara($a[0], (int) $a[1], (int) $a[2]),
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = (string) $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\n";
}
