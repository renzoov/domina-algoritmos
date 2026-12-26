<?php
// Laberintos y sudokus: solución.

$semilla = 0;
function azar(int $tope): int {
    global $semilla;
    $semilla = $semilla * 48271 % 2147483647;
    return $semilla % $tope;
}

// @parte laberinto
// Las celdas se numeran por filas. De cada una se guarda a cuáles se puede pasar
class Laberinto {
    public array $pasa;
    public array $pasos = []; // para la animación

    function __construct(public int $filas, public int $columnas) { $this->pasa = array_fill(0, $filas * $columnas, []); }

    // Arriba, derecha, abajo, izquierda: las que caen dentro
    function vecinas(int $i): array {
        $f = intdiv($i, $this->columnas);
        $c = $i % $this->columnas;
        $sale = [];
        if ($f > 0) $sale[] = $i - $this->columnas;
        if ($c < $this->columnas - 1) $sale[] = $i + 1;
        if ($f < $this->filas - 1) $sale[] = $i + $this->columnas;
        if ($c > 0) $sale[] = $i - 1;
        return $sale;
    }

    function abre(int $a, int $b): void {
        $this->pasa[$a][$b] = $this->pasa[$b][$a] = true;
        $this->pasos[] = "abre $a $b";
    }

    function dibuja(array $camino = []): string {
        $marcadas = array_flip($camino);
        $sale = ['+' . str_repeat('---+', $this->columnas)];
        for ($f = 0; $f < $this->filas; $f++) {
            $celdas = '|';
            $suelo = '+';
            for ($c = 0; $c < $this->columnas; $c++) {
                $i = $f * $this->columnas + $c;
                $celdas .= (isset($marcadas[$i]) ? ' o ' : '   ') . (isset($this->pasa[$i][$i + 1]) ? ' ' : '|');
                $suelo .= isset($this->pasa[$i][$i + $this->columnas]) ? '   +' : '---+';
            }
            array_push($sale, $celdas, $suelo);
        }
        return implode("\n", $sale);
    }
}
// @fin

// @parte dfs
// Cava por donde pueda; si se queda sin salida, retrocede
function conDfs(int $filas, int $columnas): Laberinto {
    $lab = new Laberinto($filas, $columnas);
    $vistas = [0 => true];
    $pila = [0];
    while ($pila) {
        $i = end($pila);
        $libres = array_values(array_filter($lab->vecinas($i), fn($j) => !isset($vistas[$j])));
        if (!$libres) {
            array_pop($pila);
            continue;
        }
        $j = $libres[azar(count($libres))];
        $lab->abre($i, $j);
        $vistas[$j] = true;
        $pila[] = $j;
    }
    return $lab;
}
// @fin

// @parte kruskal
function jefe(array &$padre, int $i): int {
    while ($padre[$i] !== $i) $i = $padre[$i] = $padre[$padre[$i]];
    return $i;
}

// Baraja las paredes. Tira cada una si separa dos zonas que aún no se tocan
function conKruskal(int $filas, int $columnas): Laberinto {
    $lab = new Laberinto($filas, $columnas);
    $padre = array_keys($lab->pasa);
    $paredes = [];
    foreach ($padre as $i) foreach ($lab->vecinas($i) as $j) if ($j > $i) $paredes[] = [$i, $j];
    for ($i = count($paredes) - 1; $i > 0; $i--) {
        $j = azar($i + 1);
        [$paredes[$i], $paredes[$j]] = [$paredes[$j], $paredes[$i]];
    }
    foreach ($paredes as [$a, $b]) {
        [$x, $y] = [jefe($padre, $a), jefe($padre, $b)];
        if ($x === $y) continue;
        $padre[$x] = $y;
        $lab->abre($a, $b);
    }
    return $lab;
}
// @fin

// @parte bfs
// De la primera celda a la última. Devuelve el camino y las celdas miradas, en orden
function resuelve(Laberinto $lab): array {
    $meta = count($lab->pasa) - 1;
    $viene = [0 => -1];
    $cola = [0];
    for ($n = 0; $cola[$n] !== $meta; $n++) { // la cola no se vacía: basta con avanzar por ella
        $i = $cola[$n];
        foreach ($lab->vecinas($i) as $j) {
            if (isset($lab->pasa[$i][$j]) && !isset($viene[$j])) {
                $viene[$j] = $i;
                $cola[] = $j;
            }
        }
    }
    $camino = [];
    for ($i = $meta; $i !== -1; $i = $viene[$i]) $camino[] = $i;
    return [array_reverse($camino), array_slice($cola, 0, $n + 1)];
}
// @fin

function callejones(Laberinto $lab): int { return count(array_filter($lab->pasa, fn($p) => count($p) === 1)); }

const GENERA = ['dfs' => 'conDfs', 'kruskal' => 'conKruskal'];

// @parte compara
function compara(int $n): string {
    $sale = [];
    foreach (GENERA as $nombre => $genera) {
        $camino = $cierres = $mira = 0;
        for ($vez = 0; $vez < 20; $vez++) {
            $lab = $genera($n, $n);
            [$c, $m] = resuelve($lab);
            $camino += count($c);
            $mira += count($m);
            $cierres += callejones($lab);
        }
        $sale[] = sprintf('%s: camino %d, callejones %d%%, mira %d', $nombre, intdiv($camino, 20), intdiv(100 * $cierres, 20 * $n * $n), intdiv($mira, 20));
    }
    return implode("\n", $sale);
}
// @fin

// @parte sudoku
function lee(string $texto): array { return array_map(intval(...), str_split($texto)); } // el punto vale 0

// ¿Puede ir x en la casilla i? Mira su fila, su columna y su cuadro
function cabe(array $g, int $i, int $x): bool {
    $f = intdiv($i, 9);
    $c = $i % 9;
    $f0 = $f - $f % 3;
    $c0 = $c - $c % 3;
    for ($k = 0; $k < 9; $k++) {
        if ($g[$f * 9 + $k] === $x || $g[$k * 9 + $c] === $x || $g[($f0 + intdiv($k, 3)) * 9 + $c0 + $k % 3] === $x) return false;
    }
    return true;
}

class Sudoku {
    public int $puestos = 0;
    public array $pasos = [];

    function __construct(public array $g) {}

    function resuelve(int $i = 0): bool {
        while ($i < 81 && $this->g[$i]) $i++;
        if ($i === 81) return true;
        for ($x = 1; $x <= 9; $x++) {
            if (!cabe($this->g, $i, $x)) continue;
            $this->g[$i] = $x;
            $this->puestos++;
            if ($this->resuelve($i + 1)) return true;
            $this->g[$i] = 0; // vuelta atrás
        }
        return false;
    }
    // @fin

    // @parte rapido
    // La casilla vacía con menos opciones, o nada si el tablero está lleno
    function masClara(): ?array {
        $mejor = null;
        foreach ($this->g as $i => $x) {
            if ($x) continue;
            $caben = array_filter(range(1, 9), fn($x) => cabe($this->g, $i, $x));
            if (!$mejor || count($caben) < count($mejor[1])) $mejor = [$i, $caben];
        }
        return $mejor;
    }

    function rapido(): bool {
        $casilla = $this->masClara();
        if (!$casilla) return true;
        [$i, $caben] = $casilla;
        foreach ($caben as $x) { // si no hay ninguna, se vuelve atrás ya
            $this->g[$i] = $x;
            $this->puestos++;
            $this->pasos[] = "pon $i $x";
            if ($this->rapido()) return true;
            $this->g[$i] = 0;
            $this->pasos[] = "quita $i";
        }
        return false;
    }
    // @fin

    // @parte soluciones
    // Cuántas soluciones hay, sin pasar de tope
    function cuenta(int $tope = 2): int {
        $casilla = $this->masClara();
        if (!$casilla) return 1;
        [$i, $caben] = $casilla;
        $hay = 0;
        foreach ($caben as $x) {
            if ($hay >= $tope) break;
            $this->g[$i] = $x;
            $hay += $this->cuenta($tope - $hay);
            $this->g[$i] = 0;
        }
        return $hay;
    }
    // @fin

    // ¿Hay ya dos números iguales que se ven?
    function choca(): bool {
        return array_any($this->g, fn($x, $i) => $x > 0 && !cabe(array_replace($this->g, [$i => 0]), $i, $x));
    }

    function dibuja(): string {
        return implode("\n", array_map(fn($fila) => implode(' ', str_split($fila, 3)), str_split(implode('', $this->g), 9)));
    }
}

$actual = null;
$genera = function (string $cual, array $a) use (&$actual) {
    $GLOBALS['semilla'] = (int) $a[0];
    $actual = GENERA[$cual]((int) $a[1], (int) $a[2]);
    return $actual->dibuja();
};
function conSudoku(string $texto, string $metodo): string {
    $s = new Sudoku(lee($texto));
    return $s->choca() || !$s->$metodo() ? 'sin solucion' : $s->dibuja() . "\npuestos $s->puestos";
}
$ordenes = [
    'dfs' => fn(array $a) => $genera('dfs', $a),
    'kruskal' => fn(array $a) => $genera('kruskal', $a),
    'datos' => function () use (&$actual) { return 'pasillos ' . array_sum(array_map(count(...), $actual->pasa)) / 2 . ', callejones ' . callejones($actual); },
    'resuelve' => function () use (&$actual) {
        [$camino, $miradas] = resuelve($actual);
        return 'camino ' . count($camino) . ', mira ' . count($miradas) . "\n" . $actual->dibuja($camino);
    },
    'compara' => function (array $a) {
        $GLOBALS['semilla'] = (int) $a[0];
        return compara((int) $a[1]);
    },
    'sudoku' => fn(array $a) => conSudoku($a[0], 'resuelve'),
    'rapido' => fn(array $a) => conSudoku($a[0], 'rapido'),
    'soluciones' => function (array $a) {
        $s = new Sudoku(lee($a[0]));
        return $s->choca() ? 'ninguna' : ['ninguna', 'una', 'varias'][$s->cuenta()];
    },
    'graba' => function (array $a) use (&$actual, $genera) {
        $genera(array_shift($a), $a);
        [$camino, $miradas] = resuelve($actual);
        return implode("\n", ["laberinto $a[1] $a[2]", ...$actual->pasos, ...array_map(fn($i) => "mira $i", $miradas), 'camino ' . implode(' ', $camino)]);
    },
    'graba-sudoku' => function (array $a) {
        $s = new Sudoku(lee($a[0]));
        $s->rapido();
        return implode("\n", ["sudoku $a[0]", ...$s->pasos]);
    },
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = (string) $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\n";
}
