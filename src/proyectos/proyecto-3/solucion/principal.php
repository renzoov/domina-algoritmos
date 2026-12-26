<?php
// Buscador con autocompletado y corrector: solución.

// @parte normaliza
// Con la extensión intl, Normalizer quita las tildes de cualquier idioma. Esta tabla no necesita instalar nada
const SIN_TILDE = [
    'a' => 'á à â ä ã Á À Â Ä Ã', 'e' => 'é è ê ë É È Ê Ë', 'i' => 'í ì î ï Í Ì Î Ï',
    'o' => 'ó ò ô ö õ Ó Ò Ô Ö Õ', 'u' => 'ú ù û ü Ú Ù Û Ü', 'n' => 'ñ Ñ', 'c' => 'ç Ç',
];

function palabras(string $texto): array {
    foreach (SIN_TILDE as $letra => $conTilde) $texto = str_replace(explode(' ', $conTilde), $letra, $texto);
    return preg_split('/[^a-z0-9]+/', strtolower($texto), -1, PREG_SPLIT_NO_EMPTY);
}
// @fin

// @parte indice
class Indice {
    public array $donde = []; // palabra -> documento -> veces
    public int $documentos = 0;

    function agrega(int $numero, string $texto): void {
        $this->documentos++;
        foreach (palabras($texto) as $p) $this->donde[$p][$numero] = ($this->donde[$p][$numero] ?? 0) + 1;
    }

    function conTodas(string $consulta): array {
        $listas = array_map(fn($p) => $this->donde[$p] ?? [], palabras($consulta));
        if (!$listas) return [];
        usort($listas, fn($a, $b) => count($a) <=> count($b)); // empieza por la palabra más rara
        $sale = array_keys(array_filter($listas[0], fn($d) => array_all($listas, fn($otra) => isset($otra[$d])), ARRAY_FILTER_USE_KEY));
        sort($sale);
        return $sale;
    }
}
// @fin

// @parte busca
function busca(Indice $indice, string $consulta): array {
    $puntos = [];
    foreach ($indice->conTodas($consulta) as $d) {
        $total = 0;
        foreach (palabras($consulta) as $p) {
            $donde = $indice->donde[$p];
            $rareza = log(1 + $indice->documentos / count($donde));
            $total += $donde[$d] / ($donde[$d] + 1) * $rareza; // repetir ayuda, pero cada vez menos
        }
        $puntos[] = [$d, (int) floor($total * 1000 + 0.5)];
    }
    usort($puntos, fn($a, $b) => $b[1] <=> $a[1] ?: $a[0] <=> $b[0]);
    return $puntos;
}
// @fin

// Las letras de una palabra, aunque alguna ocupe más de un byte
function letras(string $palabra): array { return preg_split('//u', $palabra, -1, PREG_SPLIT_NO_EMPTY); }

// @parte trie
class Nodo {
    public array $hijos = [];
    public int $veces = 0; // cuántas veces acaba aquí una palabra
}

class Trie {
    public Nodo $raiz;
    function __construct() { $this->raiz = new Nodo(); }

    function agrega(string $palabra): void {
        $n = $this->raiz;
        foreach (letras($palabra) as $c) $n = $n->hijos[$c] ??= new Nodo();
        $n->veces++;
    }

    function completa(string $prefijo, int $cuantas = 5): array {
        $n = $this->raiz;
        foreach (letras($prefijo) as $c) $n = $n?->hijos[$c] ?? null;
        if (!$n) return [];
        $halladas = [];
        $recorre = function (Nodo $n, string $palabra) use (&$recorre, &$halladas) {
            if ($n->veces) $halladas[] = [$n->veces, $palabra];
            foreach ($n->hijos as $c => $hijo) $recorre($hijo, $palabra . $c);
        };
        $recorre($n, $prefijo);
        usort($halladas, fn($a, $b) => $b[0] <=> $a[0] ?: strcmp($a[1], $b[1]));
        return array_column(array_slice($halladas, 0, $cuantas), 1);
    }
}
// @fin

// @parte distancia
// La fila de la tabla al añadir la letra c a la otra palabra
function siguienteFila(array $fila, array $a, string $c): array {
    $nueva = [$fila[0] + 1];
    foreach ($a as $j => $letra) $nueva[] = min($nueva[$j] + 1, $fila[$j + 1] + 1, $fila[$j] + ($letra === $c ? 0 : 1));
    return $nueva;
}

function distancia(string $a, string $b): int {
    $a = letras($a);
    $fila = range(0, count($a));
    foreach (letras($b) as $c) $fila = siguienteFila($fila, $a, $c);
    return end($fila);
}

function corrige(Trie $trie, string $palabra, int $tope = 2): string {
    $a = letras($palabra);
    $mejor = [$tope + 1, 0, 'nada']; // a qué distancia, cuántas veces se usa y cuál es
    $baja = function (Nodo $n, string $escrita, array $fila) use (&$baja, &$mejor, $a, $tope) {
        $d = end($fila);
        // más cerca, más usada, antes en el alfabeto
        if ($n->veces && ($d <=> $mejor[0] ?: $mejor[1] <=> $n->veces ?: strcmp($escrita, $mejor[2])) < 0) $mejor = [$d, $n->veces, $escrita];
        if (min($fila) > $tope) return; // ya se ha pasado: esta rama no sirve
        foreach ($n->hijos as $c => $hijo) $baja($hijo, $escrita . $c, siguienteFila($fila, $a, $c));
    };
    $baja($trie->raiz, '', range(0, count($a)));
    return $mejor[2];
}
// @fin

// @parte bloom
class Bloom {
    public array $bits;
    function __construct(int $bits = 1024, public int $cuantos = 3) { $this->bits = array_fill(0, $bits, false); }

    function sitios(string $palabra): array {
        $a = 7;
        $b = 11;
        foreach (str_split($palabra) as $c) {
            $a = ($a * 31 + ord($c)) % 1000003;
            $b = ($b * 131 + ord($c)) % 999983;
        }
        return array_map(fn($i) => ($a + $i * $b) % count($this->bits), range(0, $this->cuantos - 1));
    }

    function agrega(string $palabra): void { foreach ($this->sitios($palabra) as $s) $this->bits[$s] = true; }
    function quiza(string $palabra): bool { return array_all($this->sitios($palabra), fn($s) => $this->bits[$s]); }
}
// @fin

// @parte mide
function mide(int $n): string {
    $silabas = explode(' ', 'ca sa pe rro ga to lu na ma re mon te rio so la');
    $s = 2026;
    $silaba = function () use (&$s, $silabas) {
        $s = $s * 48271 % 2147483647;
        return $silabas[$s % count($silabas)];
    };
    $textos = [];
    for ($i = 0; $i < $n; $i++) $textos[] = implode(' ', array_map(fn() => $silaba() . $silaba() . $silaba(), range(1, 20)));
    $indice = new Indice();
    $consulta = 'casape rrogato';
    $t = hrtime(true);
    foreach ($textos as $i => $x) $indice->agrega($i, $x);
    $prepara = (hrtime(true) - $t) / 1e6;
    $t = hrtime(true);
    for ($vez = 0; $vez < 100; $vez++) $con = $indice->conTodas($consulta);
    $conIndice = (hrtime(true) - $t) / 100 / 1000;
    $t = hrtime(true);
    $sin = array_keys(array_filter($textos, fn($x) => !array_diff(explode(' ', $consulta), explode(' ', $x))));
    $sinIndice = (hrtime(true) - $t) / 1000;
    return sprintf("%d encontrados, %s sin indice\npreparar %.0f ms\nbuscar con indice %.0f us, sin indice %.0f us",
        count($con), $con === $sin ? 'igual' : 'DISTINTO', $prepara, $conIndice, $sinIndice);
}
// @fin

$indice = new Indice();
$trie = new Trie();
$bloom = new Bloom();
$ordenes = [
    'normaliza' => fn(array $xs) => implode(' ', palabras(implode(' ', $xs))),
    'doc' => function (array $xs) use ($indice, $trie, $bloom) {
        $numero = (int) array_shift($xs);
        $texto = implode(' ', $xs);
        $indice->agrega($numero, $texto);
        foreach (palabras($texto) as $p) {
            $trie->agrega($p);
            $bloom->agrega($p);
        }
    },
    'con' => fn(array $xs) => implode(' ', $indice->conTodas(implode(' ', $xs))) ?: 'nada',
    'busca' => fn(array $xs) => implode("\n", array_map(fn($x) => "$x[0] $x[1]", busca($indice, implode(' ', $xs)))) ?: 'nada',
    'completa' => fn(array $a) => implode(' ', $trie->completa($a[0])) ?: 'nada',
    'distancia' => fn(array $a) => distancia($a[0], $a[1]),
    'corrige' => fn(array $a) => corrige($trie, $a[0]),
    'quiza' => fn(array $a) => $bloom->quiza($a[0]) ? 'quiza' : 'no',
    'mide' => fn(array $a) => mide((int) $a[0]),
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = (string) $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\n";
}
