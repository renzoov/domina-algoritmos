<?php
// Red social: solución.

// Los nombres guardados como claves, en orden. PHP convierte la clave "7" en un número: aquí vuelve a ser texto
function nombres(array $mapa): array {
    $sale = array_map(strval(...), array_keys($mapa));
    sort($sale, SORT_STRING);
    return $sale;
}

// @parte red
// Un grafo sin dirección para las amistades y otro dirigido para los seguimientos
class Red {
    public array $de = []; // persona -> conjunto de personas, que son las claves
    public array $sigueA = [];

    function persona(string $a): void {
        $this->de[$a] ??= [];
        $this->sigueA[$a] ??= [];
    }

    function amigos(string $a, string $b): void {
        $this->persona($a);
        $this->persona($b);
        if ($a !== $b) $this->de[$a][$b] = $this->de[$b][$a] = true; // nadie es amigo de sí mismo
    }

    function fuera(string $a, string $b): bool {
        $estaba = isset($this->de[$a][$b]);
        unset($this->de[$a][$b], $this->de[$b][$a]);
        return $estaba;
    }

    function sigue(string $a, string $b): void {
        $this->persona($a);
        $this->persona($b);
        if ($a !== $b) $this->sigueA[$a][$b] = true;
    }
}
// @fin

// @parte comunes
// Recorre la lista corta y pregunta en la larga
function comunes(Red $red, string $a, string $b): array {
    [$corta, $larga] = [$red->de[$a], $red->de[$b]];
    if (count($corta) > count($larga)) [$corta, $larga] = [$larga, $corta];
    return nombres(array_filter($corta, fn($x) => isset($larga[$x]), ARRAY_FILTER_USE_KEY));
}
// @fin

// @parte grados
// Las personas de a hasta b por el camino más corto, o nada
function camino(Red $red, string $a, string $b): array {
    $viene = [$a => ''];
    $cola = [$a];
    for ($i = 0; $i < count($cola) && !isset($viene[$b]); $i++) {
        foreach (nombres($red->de[$cola[$i]]) as $y) {
            if (isset($viene[$y])) continue;
            $viene[$y] = $cola[$i];
            $cola[] = $y;
        }
    }
    if (!isset($viene[$b])) return [];
    $sale = [];
    for ($x = $b; $x !== ''; $x = $viene[$x]) $sale[] = $x;
    return array_reverse($sale);
}

// Cuántas personas hay a 0, 1, 2… pasos
function alcance(Red $red, string $a): array {
    $vistas = [$a => true];
    $sale = [];
    for ($ola = [$a]; $ola; $ola = $otra) {
        $sale[] = count($ola);
        $otra = [];
        foreach ($ola as $x) {
            foreach ($red->de[$x] as $y => $_) {
                if (isset($vistas[$y])) continue;
                $vistas[$y] = true;
                $otra[] = $y;
            }
        }
    }
    return $sale;
}
// @fin

// De un mapa persona -> puntos, las n primeras. Si empatan, por orden alfabético
function primeras(array $puntos, int $n): array {
    $sale = array_map(fn($x) => [$x, $puntos[$x]], nombres($puntos));
    usort($sale, fn($x, $y) => $y[1] <=> $x[1]); // usort no cambia el orden de las que empatan
    return array_slice($sale, 0, $n);
}

// @parte sugiere
// Amigos de mis amigos, por cuántas amistades tenemos en común
function sugiere(Red $red, string $a, int $n): array {
    $mias = $red->de[$a];
    $puntos = [];
    foreach ($mias as $y => $_) {
        foreach ($red->de[$y] as $z => $_) if (!isset($mias[$z])) $puntos[$z] = ($puntos[$z] ?? 0) + 1;
    }
    unset($puntos[$a]); // yo también soy amigo de mis amigos
    return primeras($puntos, $n);
}
// @fin

// @parte grupos
function jefe(array &$jefes, string $a): string {
    while ($jefes[$a] !== $a) {
        $jefes[$a] = $jefes[$jefes[$a]];
        $a = $jefes[$a];
    }
    return $a;
}

function grupos(Red $red): array {
    $jefes = $juntos = [];
    foreach (nombres($red->de) as $a) $jefes[$a] = $a;
    foreach ($red->de as $a => $suyas) {
        foreach ($suyas as $b => $_) {
            $manda = jefe($jefes, $b);
            $jefes[jefe($jefes, $a)] = $manda;
        }
    }
    foreach (nombres($red->de) as $a) $juntos[jefe($jefes, $a)][] = $a;
    $juntos = array_values($juntos);
    usort($juntos, fn($x, $y) => count($y) <=> count($x) ?: strcmp($x[0], $y[0]));
    return $juntos;
}
// @fin

// @parte puentes
// Un DFS con pila. bajo[x]: lo más arriba que se llega desde x sin volver por donde se vino
function puentes(Red $red): array {
    $entra = $bajo = $sale = [];
    foreach ($red->de as $raiz => $_) {
        if (isset($entra[$raiz])) continue;
        $entra[$raiz] = $bajo[$raiz] = count($entra);
        $pila = [[$raiz, null, array_keys($red->de[$raiz])]]; // persona, de dónde se vino y las que le quedan por mirar
        while ($pila) {
            $u = count($pila) - 1;
            [$x, $padre] = $pila[$u];
            $y = array_pop($pila[$u][2]);
            if ($y === null) {
                array_pop($pila);
                if ($padre === null) continue;
                $bajo[$padre] = min($bajo[$padre], $bajo[$x]);
                if ($bajo[$x] > $entra[$padre]) $sale[] = implode(' ', nombres([$padre => 1, $x => 1])); // de x no se sube más allá: es la única unión
            } elseif (!isset($entra[$y])) {
                $entra[$y] = $bajo[$y] = count($entra);
                $pila[] = [$y, $x, array_keys($red->de[$y])];
            } elseif ($y !== $padre) $bajo[$x] = min($bajo[$x], $entra[$y]);
        }
    }
    sort($sale, SORT_STRING);
    return $sale;
}
// @fin

// @parte influyentes
// Cada persona reparte sus puntos entre las que sigue. Un poco se reparte entre todas
function pagerank(Red $red, int $vueltas = 50, float $salta = 0.15): array {
    $n = count($red->sigueA);
    $puntos = array_fill_keys(nombres($red->sigueA), 1 / $n);
    for ($v = 0; $v < $vueltas; $v++) {
        $sueltos = 0; // quien no sigue a nadie, reparte a todas
        foreach ($puntos as $a => $p) if (!$red->sigueA[$a]) $sueltos += $p;
        $nuevos = array_fill_keys(array_keys($puntos), $salta / $n + (1 - $salta) * $sueltos / $n);
        foreach ($puntos as $a => $p) {
            $suyas = $red->sigueA[$a];
            foreach ($suyas as $b => $_) $nuevos[$b] += (1 - $salta) * $p / count($suyas);
        }
        $puntos = $nuevos;
    }
    return $puntos;
}

function influyentes(Red $red, int $n): array {
    return primeras(array_map(fn($p) => (int) floor(1000 * $p + 0.5), pagerank($red)), $n);
}
// @fin

$semilla = 0;
function dado(int $tope): int {
    global $semilla;
    $semilla = $semilla * 48271 % 2147483647;
    return $semilla % $tope;
}

// @parte azar
// Todas con todas, probando a pasar por cada persona. Lento y difícil de hacer mal
function distancias(Red $red): array {
    $gente = nombres($red->de);
    $d = [];
    foreach ($gente as $a) foreach ($gente as $b) $d[$a][$b] = $a === $b ? 0 : (isset($red->de[$a][$b]) ? 1 : 99);
    foreach ($gente as $k) foreach ($gente as $a) foreach ($gente as $b) $d[$a][$b] = min($d[$a][$b], $d[$a][$k] + $d[$k][$b]);
    return $d;
}

function pruebaAzar(int $n): string {
    for ($vez = 0; $vez < $n; $vez++) {
        $red = new Red();
        $cuantas = 2 + dado(8);
        for ($i = 0; $i < $cuantas; $i++) $red->persona("p$i");
        for ($k = dado(2 * $cuantas); $k > 0; $k--) $red->amigos('p' . dado($cuantas), 'p' . dado($cuantas));
        $mal = revisa($red);
        if ($mal) return "falla $mal: " . implode(', ', amistades($red));
    }
    return 'bien';
}

function amistades(Red $red): array {
    $sale = [];
    foreach (nombres($red->de) as $a) foreach (nombres($red->de[$a]) as $b) if (strcmp($a, $b) < 0) $sale[] = "$a $b";
    return $sale;
}

function revisa(Red $red): string {
    $d = distancias($red);
    $gente = nombres($red->de);
    $quiero = [];
    foreach ($gente as $a) {
        foreach ($gente as $b) if (count(camino($red, $a, $b)) !== ($d[$a][$b] < 99 ? $d[$a][$b] + 1 : 0)) return 'grados';
        foreach (alcance($red, $a) as $x => $k) if ($k !== count(array_keys($d[$a], $x))) return 'alcance'; // array_keys con un valor: las que valen eso
        $dos = array_map(fn($b) => [$b, count(comunes($red, $a, $b))], array_keys($d[$a], 2));
        $sale = sugiere($red, $a, 99);
        sort($sale);
        if ($sale !== $dos) return 'sugiere';
        $quiero[] = array_keys(array_filter($d[$a], fn($x) => $x < 99));
    }
    $quiero = array_values(array_unique($quiero, SORT_REGULAR)); // cada grupo sale una vez por persona
    $juntos = grupos($red);
    sort($juntos);
    sort($quiero);
    if ($juntos !== $quiero) return 'grupos';
    $rompen = array_filter(amistades($red), fn($par) => parte($red, ...explode(' ', $par)));
    return puentes($red) === array_values($rompen) ? '' : 'puentes';
}

// ¿Hay más grupos si se rompe esta amistad?
function parte(Red $red, string $a, string $b): bool {
    $antes = count(grupos($red));
    $red->fuera($a, $b);
    $despues = count(grupos($red));
    $red->amigos($a, $b);
    return $despues > $antes;
}
// @fin

// @parte mide
function mide(int $n): string {
    $red = new Red();
    for ($i = 0; $i < $n; $i++) $red->persona("p$i");
    for ($k = 0; $k < 5 * $n; $k++) {
        $a = dado($n);
        $b = dado($n);
        $red->amigos("p$a", "p$b");
        $red->sigue("p$a", 'p' . intdiv($b * $b, $n)); // los números bajos salen más: son las famosas
    }
    $hace = [
        'grados' => fn() => count(camino($red, 'p0', 'p1')) - 1 . ' pasos',
        'alcance' => fn() => implode(' ', alcance($red, 'p0')),
        'sugiere' => fn() => sugiere($red, 'p0', 1)[0][1],
        'grupos' => fn() => count(grupos($red)),
        'puentes' => fn() => count(puentes($red)),
        'influyentes' => fn() => influyentes($red, 1)[0][0],
    ];
    $sale = [];
    foreach ($hace as $nombre => $f) {
        $t = hrtime(true);
        $r = $f();
        $sale[] = sprintf('%s: %s, %.1f ms', $nombre, $r, (hrtime(true) - $t) / 1e6);
    }
    return implode("\n", $sale);
}
// @fin

$red = new Red();
const NOMBRES = ['comunes' => 2, 'grados' => 2, 'fuera' => 2, 'de' => 1, 'alcance' => 1, 'sugiere' => 1]; // cuántas personas tienen que existir
function total(array $g): int { return array_sum(array_map(count(...), $g)); }
function enLineas(array $xs): string { return implode("\n", array_map(fn($p) => implode(' ', $p), $xs)); }
$ordenes = [
    'carga' => function (array $a) use (&$red) {
        $red = new Red();
        foreach (file($a[0]) as $linea) haz($linea);
        return haz('datos');
    },
    'amigos' => function (array $a) use (&$red) { $red->amigos(...$a); },
    'fuera' => function (array $a) use (&$red) { return $red->fuera(...$a) ? 'si' : 'no'; },
    'sigue' => function (array $a) use (&$red) { $red->sigue(...$a); },
    'de' => function (array $a) use (&$red) { return implode(' ', nombres($red->de[$a[0]])) ?: 'nadie'; },
    'datos' => function () use (&$red) { return count($red->de) . ' personas, ' . total($red->de) / 2 . ' amistades, ' . total($red->sigueA) . ' seguimientos'; },
    'comunes' => function (array $a) use (&$red) { return implode(' ', comunes($red, ...$a)) ?: 'ninguna'; },
    'grados' => function (array $a) use (&$red) {
        $c = camino($red, ...$a);
        return $c ? count($c) - 1 . ': ' . implode(' ', $c) : 'no estan unidos';
    },
    'alcance' => function (array $a) use (&$red) { return implode(' ', alcance($red, $a[0])); },
    'sugiere' => function (array $a) use (&$red) { return enLineas(sugiere($red, $a[0], (int) $a[1])) ?: 'nadie'; },
    'grupos' => function () use (&$red) { return implode("\n", array_map(fn($g) => count($g) . ': ' . implode(' ', $g), grupos($red))); },
    'puentes' => function () use (&$red) { return implode("\n", puentes($red)) ?: 'ninguno'; },
    'influyentes' => function (array $a) use (&$red) { return enLineas(influyentes($red, (int) $a[0])); },
    'azar' => function (array $a) { $GLOBALS['semilla'] = (int) $a[0]; return pruebaAzar((int) $a[1]); },
    'mide' => function (array $a) { $GLOBALS['semilla'] = (int) $a[0]; return mide((int) $a[1]); },
];
function haz(string $linea): string {
    global $red, $ordenes;
    $args = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$args) return '';
    $orden = array_shift($args);
    foreach (array_slice($args, 0, NOMBRES[$orden] ?? 0) as $x) if (!isset($red->de[$x])) return "no conozco a $x";
    return (string) $ordenes[$orden]($args);
}

while (($linea = fgets(STDIN)) !== false) {
    $sale = haz($linea);
    if ($sale !== '') echo $sale, "\n";
}
