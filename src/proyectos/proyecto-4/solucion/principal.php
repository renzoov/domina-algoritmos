<?php
// Rutas en el mapa de tu ciudad: solución.

// @parte metros
// Metros en línea recta sobre la esfera entre dos puntos
function metros(array $a, array $b): float {
    [$lat1, $lon1, $lat2, $lon2] = array_map(deg2rad(...), [...$a, ...$b]);
    $h = sin(($lat2 - $lat1) / 2) ** 2 + cos($lat1) * cos($lat2) * sin(($lon2 - $lon1) / 2) ** 2;
    return 2 * 6371000 * asin(sqrt($h));
}
// @fin

// @parte carga
const PARA_COCHES = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street', 'service'];

function dato(string $linea, string $nombre): string {
    preg_match("/\\b$nombre=\"([^\"]*)\"/", $linea, $m);
    return $m[1];
}

function leeOsm(string $archivo): array {
    $puntos = $calles = $ids = $marcas = [];
    foreach (file($archivo) as $linea) {
        $linea = trim($linea);
        if (str_starts_with($linea, '<node ')) $puntos[(int) dato($linea, 'id')] = [(float) dato($linea, 'lat'), (float) dato($linea, 'lon')];
        elseif (str_starts_with($linea, '<way ')) $ids = $marcas = []; // empieza otra: se olvida la anterior
        elseif (str_starts_with($linea, '<nd ')) $ids[] = (int) dato($linea, 'ref');
        elseif (str_starts_with($linea, '<tag ')) $marcas[dato($linea, 'k')] = dato($linea, 'v');
        elseif (str_starts_with($linea, '</way>') && in_array(preg_replace('/_link$/', '', $marcas['highway'] ?? ''), PARA_COCHES)) {
            $calles[] = ['nombre' => $marcas['name'] ?? 'sin nombre', 'ids' => $ids, 'unSentido' => ($marcas['oneway'] ?? '') === 'yes'];
        }
    }
    return [$puntos, $calles];
}
// @fin

// @parte grafo
class Mapa {
    public array $tramos = []; // cruce -> a dónde se llega: [cruce, metros, calle]
    public array $puntos;

    function __construct(array $puntos, public array $calles) {
        foreach ($calles as ['nombre' => $nombre, 'ids' => $ids, 'unSentido' => $unSentido]) {
            for ($k = 1; $k < count($ids); $k++) {
                [$a, $b] = [$ids[$k - 1], $ids[$k]];
                $m = (int) ceil(metros($puntos[$a], $puntos[$b]));
                $this->tramos[$a][] = [$b, $m, $nombre];
                $this->tramos[$b] ??= []; // aunque no salga nadie, el cruce existe
                if (!$unSentido) $this->tramos[$b][] = [$a, $m, $nombre];
            }
        }
        $this->puntos = array_intersect_key($puntos, $this->tramos); // los que no son de una calle, fuera
    }

    function cerca(array $p): array {
        $mejor = [INF, 0];
        foreach ($this->puntos as $i => $q) $mejor = min($mejor, [metros($p, $q), $i]);
        return $mejor;
    }
}
// @fin

// @parte dijkstra
// El camino más corto de a hasta b. Con falta = 0 es Dijkstra; con los metros en línea recta, A*
function busca(Mapa $mapa, int $a, int $b, ?callable $falta = null): ?array {
    $falta ??= fn() => 0;
    $llevo = [$a => 0];
    $viene = $listos = [];
    $cola = new SplMinHeap(); // parejas [prioridad, cruce]: sale la menor
    $cola->insert([$falta($a), $a]);
    while (!$cola->isEmpty()) {
        $i = $cola->extract()[1];
        if (isset($listos[$i])) continue; // una copia vieja, con más metros
        $listos[$i] = true;
        if ($i === $b) break;
        foreach ($mapa->tramos[$i] as [$j, $m, $calle]) {
            $total = $llevo[$i] + $m;
            if ($total < ($llevo[$j] ?? INF)) {
                $llevo[$j] = $total;
                $viene[$j] = [$i, $calle];
                $cola->insert([$total + $falta($j), $j]);
            }
        }
    }
    if (!isset($listos[$b])) return null;
    $camino = [$b];
    $calles = [];
    for ($i = $b; $i !== $a;) { // de vuelta, siguiendo de dónde se vino
        [$i, $calle] = $viene[$i];
        $camino[] = $i;
        if (end($calles) !== $calle) $calles[] = $calle;
    }
    return ['metros' => $llevo[$b], 'mira' => count($listos), 'camino' => array_reverse($camino), 'calles' => array_reverse($calles)];
}
// @fin

// @parte a
function rapida(Mapa $mapa, int $a, int $b): ?array {
    $meta = $mapa->puntos[$b];
    return busca($mapa, $a, $b, fn($i) => (int) floor(metros($mapa->puntos[$i], $meta)));
}
// @fin

// @parte compara
function azar(int &$s, int $tope): int {
    $s = $s * 48271 % 2147483647;
    return $s % $tope;
}

// n por n cruces. Faltan una de cada diez calles y cada cruce está un poco movido
function ciudad(int $s, int $n): array {
    $puntos = $calles = $pares = [];
    for ($i = 0; $i < $n * $n; $i++) $puntos[] = [intdiv($i, $n) * 0.001 + azar($s, 400) / 1e6, $i % $n * 0.001 + azar($s, 400) / 1e6];
    for ($i = 0; $i < $n * $n; $i++) {
        if ($i % $n < $n - 1 && azar($s, 10)) $calles[] = ['nombre' => 'fila', 'ids' => [$i, $i + 1], 'unSentido' => false];
        if ($i < $n * $n - $n && azar($s, 10)) $calles[] = ['nombre' => 'columna', 'ids' => [$i, $i + $n], 'unSentido' => false];
    }
    for ($k = 0; $k < 50; $k++) $pares[] = [azar($s, $n * $n), azar($s, $n * $n)];
    return [new Mapa($puntos, $calles), $pares];
}

function compara(int $s, int $n): array {
    [$mapa, $pares] = ciudad($s, $n);
    $buenos = array_filter($pares, fn($p) => isset($mapa->tramos[$p[0]], $mapa->tramos[$p[1]]));
    $rutas = $tiempos = [];
    foreach (['busca', 'rapida'] as $metodo) {
        $t = hrtime(true);
        $rutas[] = array_map(fn($p) => $metodo($mapa, ...$p), $buenos);
        $tiempos[] = (hrtime(true) - $t) / 1e6 / count($buenos);
    }
    $iguales = array_column(array_filter($rutas[0]), 'metros') === array_column(array_filter($rutas[1]), 'metros');
    [$d, $r] = array_map(function ($xs) {
        $mira = array_column(array_filter($xs), 'mira');
        return intdiv(array_sum($mira), count($mira));
    }, $rutas);
    return ["dijkstra mira $d, a* mira $r, " . ($iguales ? 'mismos metros' : 'DISTINTO'), $tiempos];
}
// @fin

// @parte svg
function svg(Mapa $mapa, int $a, int $b): string {
    $ruta = busca($mapa, $a, $b);
    $lats = array_column($mapa->puntos, 0);
    $lons = array_column($mapa->puntos, 1);
    [$oeste, $norte] = [min($lons), max($lats)];
    $encoge = cos(deg2rad(array_sum($lats) / count($lats))); // un grado de longitud mide menos lejos del ecuador
    $escala = 560 / max((max($lons) - $oeste) * $encoge, $norte - min($lats));
    $linea = function (array $ids, string $color, int $ancho) use ($mapa, $oeste, $norte, $encoge, $escala) {
        $xy = [];
        foreach ($ids as $i) {
            [$lat, $lon] = $mapa->puntos[$i];
            $xy[] = round(20 + ($lon - $oeste) * $encoge * $escala) . ',' . round(20 + ($norte - $lat) * $escala);
        }
        return '<polyline points="' . implode(' ', $xy) . "\" fill=\"none\" stroke=\"$color\" stroke-width=\"$ancho\"/>";
    };
    $sale = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" style="background:#0b090f">'];
    foreach ($mapa->calles as $c) $sale[] = $linea($c['ids'], '#8a83a0', 3);
    if ($ruta) $sale[] = $linea($ruta['camino'], '#b6ff00', 7);
    return implode("\n", [...$sale, '</svg>']);
}
// @fin

$mapa = null;
function cuenta(?array $r): string {
    return $r ? "$r[metros] m, mira $r[mira]\n" . implode(' ', $r['camino']) . "\n" . implode(', ', $r['calles']) : 'no hay ruta';
}
$ordenes = [
    'carga' => function (array $a) use (&$mapa) {
        $mapa = new Mapa(...leeOsm($a[0]));
        return count($mapa->calles) . ' calles';
    },
    'metros' => function (array $a) use (&$mapa) { return ceil(metros($mapa->puntos[$a[0]], $mapa->puntos[$a[1]])); },
    'vecinos' => function (array $a) use (&$mapa) {
        $tramos = $mapa->tramos[$a[0]];
        sort($tramos);
        return implode("\n", array_map(fn($t) => "$t[0] $t[1] m $t[2]", $tramos)) ?: 'ninguno';
    },
    'estado' => function () use (&$mapa) { return count($mapa->tramos) . ' cruces, ' . array_sum(array_map(count(...), $mapa->tramos)) . ' tramos'; },
    'cerca' => function (array $a) use (&$mapa) {
        [$m, $i] = $mapa->cerca([(float) $a[0], (float) $a[1]]);
        return "$i a " . ceil($m) . ' m';
    },
    'ruta' => function (array $a) use (&$mapa) { return cuenta(busca($mapa, (int) $a[0], (int) $a[1])); },
    'rapida' => function (array $a) use (&$mapa) { return cuenta(rapida($mapa, (int) $a[0], (int) $a[1])); },
    'compara' => fn(array $a) => compara((int) $a[0], (int) $a[1])[0],
    'mide' => function (array $a) {
        [$sale, $ms] = compara((int) $a[0], (int) $a[1]);
        return $sale . sprintf("\ndijkstra %.2f ms, a* %.2f ms por ruta", ...$ms);
    },
    'svg' => function (array $a) use (&$mapa) { return svg($mapa, (int) $a[0], (int) $a[1]); },
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = (string) $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\n";
}
