<?php
// Compresor de archivos: solución.
// En PHP un texto es una fila de bytes: ord() da el número de cada uno y chr() hace lo contrario

// @parte bytes
function dos(int $b): string { return sprintf('%02x', $b); }
// Un byte, para leerlo: la letra si se puede ver, y si no, en hexadecimal
function nombre(int $b): string { return $b >= 33 && $b <= 126 ? chr($b) : dos($b); }
// Ida y vuelta a hexadecimal: las trae el lenguaje, bin2hex() y hex2bin()
// @fin

// @parte huffman
// De cada byte que aparece, cuántos bits mide su código
function largos(string $datos): array {
    $veces = count_chars($datos, 1); // byte -> cuántas veces
    $largo = array_map(fn() => count($veces) === 1 ? 1 : 0, $veces);
    $monton = new SplMinHeap(); // [veces, turno, hojas]: sale el de menos veces y, si empatan, el de menor turno
    foreach ($veces as $b => $v) $monton->insert([$v, $b, [$b]]);
    for ($turno = 256; count($monton) > 1; $turno++) {
        [$a, $b] = [$monton->extract(), $monton->extract()];
        $hojas = [...$a[2], ...$b[2]];
        foreach ($hojas as $h) $largo[$h]++; // todos bajan un piso
        $monton->insert([$a[0] + $b[0], $turno, $hojas]);
    }
    return $largo;
}

// Los códigos, solo a partir de los largos: por orden, sumando uno
function codigos(array $largo): array {
    ksort($largo);
    asort($largo); // por largo; los empates se quedan como estaban, por byte
    $sale = [];
    $codigo = $antes = 0;
    foreach ($largo as $b => $n) {
        $codigo <<= $n - $antes;
        $sale[$b] = str_pad(decbin($codigo), $n, '0', STR_PAD_LEFT);
        $codigo++;
        $antes = $n;
    }
    return $sale;
}
// @fin

// @parte lz77
const VENTANA = 4096, MINIMO = 3, MAXIMO = 18, INTENTOS = 64;

// Bytes sueltos y copias [distancia, largo]
function fichas(string $datos): array {
    $total = strlen($datos);
    $vistos = $sale = []; // vistos: trío de bytes -> posiciones
    for ($i = 0; $i < $total;) {
        $mejor = $distancia = 0;
        $donde = $i + 2 < $total ? $vistos[substr($datos, $i, 3)] ?? [] : [];
        for ($k = count($donde) - 1; $k >= max(0, count($donde) - INTENTOS) && $i - $donde[$k] <= VENTANA; $k--) {
            $n = 0;
            while ($n < MAXIMO && $i + $n < $total && $datos[$donde[$k] + $n] === $datos[$i + $n]) $n++;
            if ($n > $mejor) [$mejor, $distancia] = [$n, $i - $donde[$k]];
        }
        $avanza = $mejor >= MINIMO ? $mejor : 1;
        $sale[] = $mejor >= MINIMO ? [$distancia, $mejor] : ord($datos[$i]);
        for ($k = $i; $k < min($i + $avanza, $total - 2); $k++) $vistos[substr($datos, $k, 3)][] = $k;
        $i += $avanza;
    }
    return $sale;
}

function deshace(array $fichas): string {
    $sale = '';
    foreach ($fichas as $f) {
        if (is_int($f)) $sale .= chr($f);
        else for ($k = 0; $k < $f[1]; $k++) $sale .= $sale[-$f[0]]; // byte a byte: la copia puede pisarse a sí misma
    }
    return $sale;
}
// @fin

// @parte junta
// Grupos de 8 fichas. Delante, un byte que dice cuáles son copias
function lzABytes(string $datos): string {
    $sale = '';
    foreach (array_chunk(fichas($datos), 8) as $ocho) {
        $marca = 0;
        $grupo = '';
        foreach ($ocho as $k => $f) {
            if (is_int($f)) {
                $grupo .= chr($f);
                continue;
            }
            $marca |= 1 << $k;
            $grupo .= pack('n', ($f[0] - 1) << 4 | $f[1] - MINIMO); // 12 bits de distancia y 4 de largo
        }
        $sale .= chr($marca) . $grupo;
    }
    return $sale;
}

function bytesALz(string $datos): string {
    $fichas = [];
    for ($i = 0; $i < strlen($datos);) {
        $marca = ord($datos[$i++]);
        for ($k = 0; $k < 8 && $i < strlen($datos); $k++) {
            if ($marca >> $k & 1) {
                $junto = unpack('n', $datos, $i)[1];
                $fichas[] = [($junto >> 4) + 1, ($junto & 15) + MINIMO];
                $i += 2;
            } else $fichas[] = ord($datos[$i++]);
        }
    }
    return deshace($fichas);
}

// Cuántos bytes son, la tabla de largos y los bits, de ocho en ocho
function huffABytes(string $datos): string {
    $sale = pack('N', strlen($datos));
    if ($datos === '') return $sale;
    $largo = largos($datos);
    $codigo = codigos($largo);
    $sale .= chr(count($largo) - 1);
    ksort($largo);
    foreach ($largo as $b => $n) $sale .= chr($b) . chr($n);
    $bits = '';
    foreach (str_split($datos) as $c) $bits .= $codigo[ord($c)];
    foreach (str_split($bits, 8) as $ocho) $sale .= chr(bindec(str_pad($ocho, 8, '0'))); // se rellena hasta completar el último byte
    return $sale;
}

function bytesAHuff(string $datos): string {
    $total = unpack('N', $datos)[1];
    if (!$total) return '';
    $fin = 5 + 2 * (ord($datos[4]) + 1);
    $largo = [];
    for ($i = 5; $i < $fin; $i += 2) $largo[ord($datos[$i])] = ord($datos[$i + 1]);
    $byte = [];
    foreach (codigos($largo) as $b => $c) $byte["c$c"] = chr($b); // la c delante, para que PHP no lo tome por un número
    $sale = '';
    $llevo = 'c';
    for ($i = $fin; $i < strlen($datos); $i++) {
        foreach (str_split(sprintf('%08b', ord($datos[$i]))) as $bit) {
            $llevo .= $bit;
            if (isset($byte[$llevo]) && strlen($sale) < $total) {
                $sale .= $byte[$llevo];
                $llevo = 'c';
            }
        }
    }
    return $sale;
}

const FIRMA = 'DA1';
function comprime(string $datos): string { return FIRMA . huffABytes(lzABytes($datos)); }
function descomprime(string $datos): string {
    if (!str_starts_with($datos, FIRMA)) throw new RuntimeException('no es un archivo de este programa');
    return bytesALz(bytesAHuff(substr($datos, 3)));
}
// @fin

// @parte etapas
function etapas(string $datos): string {
    $sale = [];
    foreach (['original' => $datos, 'solo lz77' => lzABytes($datos), 'solo huffman' => huffABytes($datos), 'los dos' => comprime($datos)] as $que => $x) {
        $sale[] = "$que " . strlen($x) . ' bytes, ' . intdiv(100 * strlen($x), max(1, strlen($datos))) . '%';
    }
    return implode("\n", $sale);
}
// @fin

// @parte azar
function dado(int &$s, int $tope): int {
    $s = $s * 48271 % 2147483647;
    return $s % $tope;
}

function azar(int $s, int $n): string {
    for ($vez = 0; $vez < $n; $vez++) {
        $letras = [1, 2, 4, 256][$vez % 4]; // todo igual, casi igual, pocas letras, ruido
        $datos = '';
        for ($k = dado($s, 300); $k > 0; $k--) $datos .= chr(dado($s, $letras));
        if (descomprime(comprime($datos)) !== $datos) return "falla en el $vez: " . bin2hex($datos);
    }
    return 'bien';
}
// @fin

// @parte gzip
function comparaGzip(string $datos): string {
    $sale = [];
    foreach (['mio' => 'comprime', 'gzip' => 'gzencode'] as $nombre => $hace) {
        $t = hrtime(true);
        $n = strlen($hace($datos));
        $sale[] = sprintf('%s %d bytes en %.0f ms', $nombre, $n, (hrtime(true) - $t) / 1e6);
    }
    return implode("\n", $sale);
}
// @fin

$ordenes = [
    'bytes' => fn(array $xs) => implode(' ', str_split(bin2hex(implode(' ', $xs)), 2)),
    'huffman' => function (array $xs) {
        $datos = implode(' ', $xs);
        $veces = count_chars($datos, 1);
        $bits = 0;
        $filas = [];
        foreach (codigos(largos($datos)) as $b => $c) {
            $filas[] = nombre($b) . " $veces[$b] $c";
            $bits += $veces[$b] * strlen($c);
        }
        return implode("\n", [...$filas, 8 * strlen($datos) . " bits -> $bits"]);
    },
    'lz77' => fn(array $xs) => implode(' ', array_map(fn($f) => is_int($f) ? nombre($f) : "($f[0],$f[1])", fichas(implode(' ', $xs)))),
    'comprime' => fn(array $xs) => bin2hex(comprime(implode(' ', $xs))),
    'descomprime' => fn(array $a) => descomprime(hex2bin($a[0])),
    'guarda' => function (array $a) {
        $datos = file_get_contents($a[0]);
        return strlen($datos) . ' -> ' . file_put_contents($a[1], comprime($datos)) . ' bytes';
    },
    'abre' => function (array $a) {
        try {
            return file_put_contents($a[1], descomprime(file_get_contents($a[0]))) . ' bytes';
        } catch (RuntimeException $e) {
            return $e->getMessage();
        }
    },
    'iguales' => fn(array $a) => file_get_contents($a[0]) === file_get_contents($a[1]) ? 'si' : 'no',
    'etapas' => fn(array $a) => etapas(file_get_contents($a[0])),
    'azar' => fn(array $a) => azar((int) $a[0], (int) $a[1]),
    'gzip' => fn(array $a) => comparaGzip(file_get_contents($a[0])),
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = (string) $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\n";
}
