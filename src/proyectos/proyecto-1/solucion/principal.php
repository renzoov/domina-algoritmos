<?php
// Tu propia librería de estructuras: solución.

// @parte arreglo
class Arreglo {
    public SplFixedArray $casillas; // la memoria reservada
    public int $n = 0;              // las que se usan

    function __construct() { $this->casillas = new SplFixedArray(4); }

    function agrega(mixed $x): void {
        if ($this->n === count($this->casillas)) {
            $nuevas = new SplFixedArray(2 * $this->n);
            for ($i = 0; $i < $this->n; $i++) $nuevas[$i] = $this->casillas[$i];
            $this->casillas = $nuevas;
        }
        $this->casillas[$this->n++] = $x;
    }

    function lee(int $i): mixed {
        if ($i < 0 || $i >= $this->n) throw new OutOfRangeException("$i");
        return $this->casillas[$i];
    }

    function quita(): mixed {
        $x = $this->lee($this->n - 1);
        $this->casillas[--$this->n] = null; // que nadie siga sujetando ese dato
        return $x;
    }
}
// @fin

// @parte lista
class Nodo {
    public Nodo $antes;
    public Nodo $despues;
    function __construct(public string $dato) { $this->antes = $this->despues = $this; }
}

class Lista {
    public Nodo $guardia; // un nodo sin dato: une el final con el principio

    function __construct() { $this->guardia = new Nodo(''); }

    function entre(Nodo $a, string $dato, Nodo $b): void {
        $n = new Nodo($dato);
        $n->antes = $a;
        $n->despues = $b;
        $a->despues = $b->antes = $n;
    }
    function alInicio(string $dato): void { $this->entre($this->guardia, $dato, $this->guardia->despues); }
    function alFinal(string $dato): void { $this->entre($this->guardia->antes, $dato, $this->guardia); }

    function quita(string $dato): bool {
        $n = $this->guardia->despues;
        while ($n !== $this->guardia && $n->dato !== $dato) $n = $n->despues;
        if ($n === $this->guardia) return false;
        $n->antes->despues = $n->despues;
        $n->despues->antes = $n->antes;
        return true;
    }

    function datos(bool $alReves = false): array {
        $sale = [];
        $sigue = fn(Nodo $n) => $alReves ? $n->antes : $n->despues;
        for ($n = $sigue($this->guardia); $n !== $this->guardia; $n = $sigue($n)) $sale[] = $n->dato;
        return $sale;
    }
}
// @fin

// @parte tabla
class Tabla {
    public array $cubetas;
    public int $n = 0;

    function __construct() { $this->cubetas = array_fill(0, 8, []); }

    // El número de la cubeta que le toca
    function cubeta(string $llave): int {
        $h = 0;
        for ($i = 0; $i < strlen($llave); $i++) $h = ($h * 31 + ord($llave[$i])) % 4294967296;
        return $h % count($this->cubetas);
    }

    // En qué cubeta y en qué lugar está, o nada
    function busca(string $llave): ?array {
        $c = $this->cubeta($llave);
        foreach ($this->cubetas[$c] as $i => $par) if ($par[0] === $llave) return [$c, $i];
        return null;
    }

    function pon(string $llave, mixed $valor): bool {
        if ([$c, $i] = $this->busca($llave)) {
            $this->cubetas[$c][$i][1] = $valor;
            return false;
        }
        $this->cubetas[$this->cubeta($llave)][] = [$llave, $valor];
        $this->n++;
        if ($this->n > 0.75 * count($this->cubetas)) $this->crece();
        return true;
    }

    function crece(): void {
        $viejas = $this->cubetas;
        $this->cubetas = array_fill(0, 2 * count($viejas), []);
        foreach ($viejas as $cubeta) foreach ($cubeta as $par) $this->cubetas[$this->cubeta($par[0])][] = $par; // cada llave cambia de sitio
    }

    function lee(string $llave): mixed {
        $donde = $this->busca($llave);
        return $donde ? $this->cubetas[$donde[0]][$donde[1]][1] : null;
    }

    function borra(string $llave): bool {
        $donde = $this->busca($llave);
        if (!$donde) return false;
        [$c, $i] = $donde;
        $this->cubetas[$c][$i] = end($this->cubetas[$c]); // el último ocupa su lugar
        array_pop($this->cubetas[$c]);
        $this->n--;
        return true;
    }
}
// @fin

// @parte monticulo
class Monticulo {
    public array $xs = [];

    function cambia(int $i, int $j): void { [$this->xs[$i], $this->xs[$j]] = [$this->xs[$j], $this->xs[$i]]; }

    function mete(int $x): void {
        $this->xs[] = $x;
        $i = count($this->xs) - 1;
        while ($i > 0 && $this->xs[$i] < $this->xs[($i - 1) >> 1]) { // sube mientras gane a su padre
            $this->cambia($i, ($i - 1) >> 1);
            $i = ($i - 1) >> 1;
        }
    }

    function saca(): int {
        $menor = $this->xs[0];
        $ultimo = array_pop($this->xs);
        if (!$this->xs) return $menor;
        $this->xs[0] = $ultimo;
        for ($i = 0; ; $i = $m) { // baja por el hijo menor
            $m = $i;
            foreach ([2 * $i + 1, 2 * $i + 2] as $h) if ($h < count($this->xs) && $this->xs[$h] < $this->xs[$m]) $m = $h;
            if ($m === $i) return $menor;
            $this->cambia($i, $m);
        }
    }
}
// @fin

// @parte arbol
class Hoja {
    public ?Hoja $izq = null;
    public ?Hoja $der = null;
    public int $alto = 1;
    function __construct(public int $x) {}
}

function alto(?Hoja $n): int { return $n?->alto ?? 0; }

function mideAlto(Hoja $n): Hoja {
    $n->alto = 1 + max(alto($n->izq), alto($n->der));
    return $n;
}
function giraDerecha(Hoja $n): Hoja {
    $s = $n->izq;
    $n->izq = $s->der;
    $s->der = mideAlto($n);
    return mideAlto($s);
}
function giraIzquierda(Hoja $n): Hoja {
    $s = $n->der;
    $n->der = $s->izq;
    $s->izq = mideAlto($n);
    return mideAlto($s);
}

function mete(?Hoja $n, int $x): Hoja {
    if (!$n) return new Hoja($x);
    if ($x < $n->x) $n->izq = mete($n->izq, $x);
    elseif ($x > $n->x) $n->der = mete($n->der, $x);
    mideAlto($n);
    if (alto($n->izq) - alto($n->der) > 1) {
        if (alto($n->izq->der) > alto($n->izq->izq)) $n->izq = giraIzquierda($n->izq); // en zigzag: primero se endereza
        return giraDerecha($n);
    }
    if (alto($n->der) - alto($n->izq) > 1) {
        if (alto($n->der->izq) > alto($n->der->der)) $n->der = giraDerecha($n->der);
        return giraIzquierda($n);
    }
    return $n;
}

function esta(?Hoja $n, int $x): bool {
    while ($n && $n->x !== $x) $n = $x < $n->x ? $n->izq : $n->der;
    return $n !== null;
}
function enOrden(?Hoja $n): array { return $n ? [...enOrden($n->izq), $n->x, ...enOrden($n->der)] : []; }
// @fin

// @parte azar
function azar(int $s, int $n): string {
    $tabla = new Tabla();
    $monticulo = new Monticulo();
    $suyo = new SplMinHeap(); // el montículo que trae PHP
    $suya = $conjunto = [];
    $raiz = null;
    for ($paso = 0; $paso < $n; $paso++) {
        $s = $s * 48271 % 2147483647;
        $que = $s % 5;
        $x = intdiv($s, 5) % 100; // pocas llaves: se repiten y se borran
        if ($que < 2) {
            $tabla->pon("$x", $paso);
            $suya[$x] = $paso;
            $raiz = mete($raiz, $x);
            $conjunto[$x] = true;
        } elseif ($que === 2) {
            if ($tabla->borra("$x") !== isset($suya[$x])) return "la tabla falla al borrar en el paso $paso";
            unset($suya[$x]);
        } elseif ($que === 3 || $suyo->isEmpty()) {
            $monticulo->mete($x);
            $suyo->insert($x);
        } elseif ($monticulo->saca() !== $suyo->extract()) return "el monticulo falla en el paso $paso";
        if ($tabla->lee("$x") !== ($suya[$x] ?? null) || $tabla->n !== count($suya)) return "la tabla falla en el paso $paso";
        if (esta($raiz, $x) !== isset($conjunto[$x])) return "el arbol falla en el paso $paso";
    }
    ksort($conjunto);
    return enOrden($raiz) === array_keys($conjunto) ? 'bien' : 'el arbol no esta en orden';
}
// @fin

// @parte mide
function cronometra(callable $hace): int {
    $mejor = INF;
    for ($vez = 0; $vez < 3; $vez++) { // el mejor de tres: menos ruido
        $t = hrtime(true);
        $hace();
        $mejor = min($mejor, hrtime(true) - $t);
    }
    return (int) round($mejor / 1e6);
}

function mide(int $n): string {
    $mia = cronometra(function () use ($n) { $t = new Tabla(); for ($i = 0; $i < $n; $i++) $t->pon("$i", $i); });
    $suya = cronometra(function () use ($n) { $t = []; for ($i = 0; $i < $n; $i++) $t["$i"] = $i; });
    $mio = cronometra(function () use ($n) {
        $m = new Monticulo();
        for ($i = 0; $i < $n; $i++) $m->mete($i * 48271 % 65537);
        while ($m->xs) $m->saca();
    });
    $suyo = cronometra(function () use ($n) {
        $m = new SplMinHeap();
        for ($i = 0; $i < $n; $i++) $m->insert($i * 48271 % 65537);
        while (!$m->isEmpty()) $m->extract();
    });
    return "tabla: la mia $mia ms, la del lenguaje $suya ms\nmonticulo: el mio $mio ms, el del lenguaje $suyo ms";
}
// @fin

$arreglo = new Arreglo();
$lista = new Lista();
$tabla = new Tabla();
$monticulo = new Monticulo();
$arbol = null;
function si(bool $x): string { return $x ? 'si' : 'no'; }

$ordenes = [
    'arreglo' => function (array $xs) use ($arreglo) {
        $que = array_shift($xs);
        if ($que === 'agrega') {
            foreach ($xs as $x) $arreglo->agrega($x);
            return "tamano $arreglo->n capacidad " . count($arreglo->casillas);
        }
        if ($que === 'muestra') return implode(' ', array_slice($arreglo->casillas->toArray(), 0, $arreglo->n)) ?: 'vacio';
        try {
            return $que === 'lee' ? $arreglo->lee((int) $xs[0]) : $arreglo->quita();
        } catch (OutOfRangeException) {
            return $que === 'lee' ? 'fuera' : 'vacio';
        }
    },
    'lista' => fn(array $a) => match ($a[0]) {
        'inicio' => $lista->alInicio($a[1]),
        'final' => $lista->alFinal($a[1]),
        'quita' => si($lista->quita($a[1])),
        default => implode(' ', $lista->datos($a[0] === 'reves')) ?: 'vacia',
    },
    'tabla' => fn(array $a) => match ($a[0]) {
        'pon' => $tabla->pon($a[1], $a[2]) ? 'nueva' : 'cambiada',
        'lee' => $tabla->lee($a[1]) ?? 'no esta',
        'borra' => si($tabla->borra($a[1])),
        default => "$tabla->n de " . count($tabla->cubetas),
    },
    'monticulo' => function (array $xs) use ($monticulo) {
        $que = array_shift($xs);
        if ($que === 'mete') {
            foreach ($xs as $x) $monticulo->mete((int) $x);
            return '';
        }
        if (!$monticulo->xs) return 'vacio';
        return match ($que) { 'muestra' => implode(' ', $monticulo->xs), 'mira' => $monticulo->xs[0], default => $monticulo->saca() };
    },
    'arbol' => function (array $xs) use (&$arbol) {
        $que = array_shift($xs);
        if ($que === 'mete') {
            foreach ($xs as $x) $arbol = mete($arbol, (int) $x);
            return '';
        }
        return match ($que) { 'esta' => si(esta($arbol, (int) $xs[0])), 'altura' => alto($arbol), default => implode(' ', enOrden($arbol)) };
    },
    'azar' => fn(array $a) => azar((int) $a[0], (int) $a[1]),
    'mide' => fn(array $a) => mide((int) $a[0]),
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = (string) $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\n";
}
