<?php
// Comparador de textos como el de Git: solución.

// @parte comun
// t[i][j]: cuántas líneas comunes hay desde a[i] y b[j] hasta el final
function tabla(array $a, array $b): array {
    $t = array_fill(0, count($a) + 1, array_fill(0, count($b) + 1, 0));
    for ($i = count($a) - 1; $i >= 0; $i--) {
        for ($j = count($b) - 1; $j >= 0; $j--) $t[$i][$j] = $a[$i] === $b[$j] ? $t[$i + 1][$j + 1] + 1 : max($t[$i + 1][$j], $t[$i][$j + 1]);
    }
    return $t;
}

function comun(array $a, array $b): array {
    $t = tabla($a, $b);
    $sale = [];
    for ($i = $j = 0; $i < count($a) && $j < count($b);) {
        if ($a[$i] === $b[$j]) {
            $sale[] = $a[$i++];
            $j++;
        } elseif ($t[$i + 1][$j] >= $t[$i][$j + 1]) $i++;
        else $j++;
    }
    return $sale;
}
// @fin

// @parte myers
// ¿Se llega a la diagonal k bajando (línea nueva) o yendo a la derecha (línea fuera)?
function baja(array $v, int $k, int $d): bool { return $k === -$d || ($k !== $d && $v[$k - 1] < $v[$k + 1]); }

// El guion más corto: lista de ['=' | '-' | '+', línea]. Y cuántos pasos dio
function myers(array $a, array $b): array {
    [$n, $m] = [count($a), count($b)];
    $v = [1 => 0]; // diagonal -> hasta dónde se llega. En PHP una clave puede ser negativa
    $fotos = [];
    $pasos = 0;
    for ($d = 0; ; $d++) {
        $fotos[] = $v; // hasta dónde se llegaba con d - 1 cambios
        for ($k = -$d; $k <= $d; $k += 2) {
            $x = baja($v, $k, $d) ? $v[$k + 1] : $v[$k - 1] + 1;
            for (; $x < $n && $x - $k < $m && $a[$x] === $b[$x - $k]; $x++) $pasos++; // las líneas iguales salen gratis
            $v[$k] = $x;
            $pasos++;
            if ($x >= $n && $x - $k >= $m) return [vuelve($a, $b, $fotos), $pasos];
        }
    }
}

// Del final al principio, deshaciendo cada paso con las fotos
function vuelve(array $a, array $b, array $fotos): array {
    $sale = [];
    [$x, $y] = [count($a), count($b)];
    for ($d = count($fotos) - 1; $d >= 0; $d--) {
        $v = $fotos[$d];
        $k = $x - $y;
        $antes = baja($v, $k, $d) ? $k + 1 : $k - 1;
        $px = $v[$antes];
        $py = $px - $antes;
        while ($x > $px && $y > $py && $x > 0 && $y > 0) {
            $sale[] = ['=', $a[--$x]];
            $y--;
        }
        if ($d > 0) {
            $sale[] = $x === $px ? ['+', $b[$py]] : ['-', $a[$px]];
            [$x, $y] = [$px, $py];
        }
    }
    return array_reverse($sale);
}
// @fin

// @parte diff
// Parte el guion en trozos con cambios
function trozos(array $guion, int $contexto): array {
    $grupos = [];
    foreach ($guion as $i => [$que]) {
        if ($que === '=') continue;
        $u = count($grupos) - 1;
        if ($u >= 0 && $i - $grupos[$u][1] <= 2 * $contexto + 1) $grupos[$u][1] = $i; // dos cambios cercanos comparten trozo
        else $grupos[] = [$i, $i];
    }
    $cuenta = fn(array $ys, string $fuera) => count(array_filter($ys, fn($y) => $y[0] !== $fuera));
    return array_map(function ($grupo) use ($guion, $contexto, $cuenta) {
        $desde = max(0, $grupo[0] - $contexto);
        $antes = array_slice($guion, 0, $desde);
        $dentro = array_slice($guion, $desde, $grupo[1] + $contexto + 1 - $desde);
        [$na, $nb] = [$cuenta($dentro, '+'), $cuenta($dentro, '-')];
        return [
            'va' => $cuenta($antes, '+') + ($na ? 1 : 0), 'na' => $na, 'vb' => $cuenta($antes, '-') + ($nb ? 1 : 0), 'nb' => $nb,
            'renglones' => array_map(fn($p) => ($p[0] === '=' ? ' ' : $p[0]) . $p[1], $dentro),
        ];
    }, $grupos);
}

function escribeDiff(array $ts): string {
    if (!$ts) return 'sin cambios';
    $sale = ['--- viejo', '+++ nuevo'];
    foreach ($ts as $t) array_push($sale, "@@ -$t[va],$t[na] +$t[vb],$t[nb] @@", ...$t['renglones']);
    return implode("\n", $sale);
}
// @fin

// @parte palabras
function palabras(string $vieja, string $nueva): string {
    $parte = fn(string $x) => preg_split('/ /', $x, -1, PREG_SPLIT_NO_EMPTY);
    $grupos = [];
    foreach (myers($parte($vieja), $parte($nueva))[0] as [$que, $palabra]) {
        $u = count($grupos) - 1;
        if ($u >= 0 && $grupos[$u][0] === $que) $grupos[$u][1] .= " $palabra"; // palabras seguidas del mismo tipo, juntas
        else $grupos[] = [$que, $palabra];
    }
    return implode(' ', array_map(fn($g) => match ($g[0]) { '=' => $g[1], '-' => "[-$g[1]-]", '+' => "{+$g[1]+}" }, $grupos));
}
// @fin

// @parte aplica
function leeParche(array $lineas): array {
    $ts = [];
    foreach ($lineas as $linea) {
        if (preg_match('/^@@ -(\d+),(\d+) \+(\d+),(\d+) @@/', $linea, $m)) {
            $ts[] = ['va' => (int) $m[1], 'na' => (int) $m[2], 'vb' => (int) $m[3], 'nb' => (int) $m[4], 'renglones' => []];
        } elseif ($ts) $ts[count($ts) - 1]['renglones'][] = $linea; // las dos primeras líneas son los nombres
    }
    return $ts;
}

function alReves(array $ts): array {
    return array_map(fn($t) => [
        'va' => $t['vb'], 'na' => $t['nb'], 'vb' => $t['va'], 'nb' => $t['na'],
        'renglones' => array_map(fn($r) => strtr($r[0], '+-', '-+') . substr($r, 1), $t['renglones']),
    ], $ts);
}

// Las líneas nuevas y los avisos. Si un trozo no encaja, sin líneas y con el motivo
function aplica(array $lineas, array $ts): array {
    $sale = $avisos = [];
    $usadas = $movido = 0;
    $sin = fn(array $renglones, string $fuera) => array_map(fn($r) => substr($r, 1), array_values(array_filter($renglones, fn($r) => $r[0] !== $fuera)));
    foreach ($ts as $i => $t) {
        $busca = $sin($t['renglones'], '+');
        $espera = $t['va'] - ($t['na'] ? 1 : 0) + $movido;
        $encaja = fn(int $p) => $p >= $usadas && $p + $t['na'] <= count($lineas) && array_slice($lineas, $p, count($busca)) === $busca;
        $lejos = 0;
        while ($lejos <= count($lineas) && !$encaja($espera - $lejos) && !$encaja($espera + $lejos)) $lejos++;
        if ($lejos > count($lineas)) return [null, ['el trozo ' . $i + 1 . ' no encaja']];
        $donde = $encaja($espera - $lejos) ? $espera - $lejos : $espera + $lejos;
        if ($lejos) $avisos[] = 'trozo ' . $i + 1 . ' movido ' . $donde - $espera;
        $movido += $donde - $espera;
        array_push($sale, ...array_slice($lineas, $usadas, $donde - $usadas), ...$sin($t['renglones'], '-'));
        $usadas = $donde + $t['na'];
    }
    return [[...$sale, ...array_slice($lineas, $usadas)], $avisos];
}
// @fin

function cambios(array $guion): int { return count(array_filter($guion, fn($p) => $p[0] !== '=')); }

function dado(int &$s, int $tope): int {
    $s = $s * 48271 % 2147483647;
    return $s % $tope;
}

// @parte azar
function azar(int $s, int $n): string {
    $texto = function () use (&$s) {
        $sale = [];
        for ($k = dado($s, 12); $k > 0; $k--) $sale[] = (string) dado($s, 3);
        return $sale;
    };
    for ($vez = 0; $vez < $n; $vez++) {
        [$a, $b] = [$texto(), $texto()];
        [$guion] = myers($a, $b);
        $ts = leeParche(explode("\n", escribeDiff(trozos($guion, $vez % 4))));
        $bien = [
            'minimo' => cambios($guion) === count($a) + count($b) - 2 * count(comun($a, $b)),
            'aplica' => aplica($a, $ts) === [$b, []],
            'deshace' => aplica($b, alReves($ts)) === [$a, []],
        ];
        foreach ($bien as $que => $vale) if (!$vale) return "falla $que: " . implode(' ', $a) . ' | ' . implode(' ', $b);
    }
    return 'bien';
}
// @fin

// @parte compara
function textos(int $s, int $n, int $c): array {
    $a = [];
    for ($i = 0; $i < $n; $i++) $a[] = 'linea ' . dado($s, 1000);
    $b = $a;
    for ($i = 0; $i < $c; $i++) $b[dado($s, $n)] = "cambio $i";
    return [$a, $b];
}

function compara(int $s, int $n, int $c, bool $tiempos = false): string {
    [$a, $b] = textos($s, $n, $c);
    $t0 = hrtime(true);
    tabla($a, $b);
    $t1 = hrtime(true);
    [$guion, $pasos] = myers($a, $b);
    $t2 = hrtime(true);
    return 'tabla ' . $n * $n . " casillas, myers $pasos pasos, " . cambios($guion) . ' cambios'
        . ($tiempos ? sprintf("\ntabla %.1f ms, myers %.1f ms", ($t1 - $t0) / 1e6, ($t2 - $t1) / 1e6) : '');
}
// @fin

function lee(string $archivo): array { return file($archivo, FILE_IGNORE_NEW_LINES); }
function escribe(string $archivo, array $lineas): void { file_put_contents($archivo, implode('', array_map(fn($l) => "$l\n", $lineas))); }

$viejo = $nuevo = [];
$conParche = function (array $a, callable $gira) {
    $ts = $gira(leeParche(lee($a[1])));
    [$sale, $avisos] = aplica(lee($a[0]), $ts);
    if ($sale === null) return implode("\n", $avisos);
    escribe($a[2], $sale);
    return implode("\n", ['trozos aplicados: ' . count($ts), ...$avisos]);
};
$ordenes = [
    'viejo' => function (array $xs) use (&$viejo) { $viejo[] = implode(' ', $xs); },
    'nuevo' => function (array $xs) use (&$nuevo) { $nuevo[] = implode(' ', $xs); },
    'limpia' => function () use (&$viejo, &$nuevo) { $viejo = $nuevo = []; },
    'comun' => function () use (&$viejo, &$nuevo) {
        $c = comun($viejo, $nuevo);
        return implode("\n", [count($c), ...$c]);
    },
    'myers' => function () use (&$viejo, &$nuevo) {
        [$guion] = myers($viejo, $nuevo);
        return trim(cambios($guion) . " cambios\n" . implode('', array_column($guion, 0)));
    },
    'diff' => function (array $a) use (&$viejo, &$nuevo) { return escribeDiff(trozos(myers($viejo, $nuevo)[0], (int) $a[0])); },
    'palabras' => fn(array $xs) => palabras(...explode('|', implode(' ', $xs))),
    'crea' => function (array $a) {
        $ts = trozos(myers(lee($a[0]), lee($a[1]))[0], 3);
        escribe($a[2], explode("\n", escribeDiff($ts)));
        return 'trozos: ' . count($ts);
    },
    'aplica' => fn(array $a) => $conParche($a, fn($ts) => $ts),
    'deshace' => fn(array $a) => $conParche($a, 'alReves'),
    'iguales' => fn(array $a) => lee($a[0]) === lee($a[1]) ? 'si' : 'no',
    'compara' => fn(array $a) => compara((int) $a[0], (int) $a[1], (int) $a[2]),
    'mide' => fn(array $a) => compara((int) $a[0], (int) $a[1], (int) $a[2], true),
    'azar' => fn(array $a) => azar((int) $a[0], (int) $a[1]),
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = (string) $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\n";
}
