<?php
// Base de datos clave-valor: solución.
// Las claves se comparan con strcmp(): con <, PHP tomaría "10" y "9" por números

$semilla = 2026;
function azar(int $tope): int {
    global $semilla;
    $semilla = $semilla * 48271 % 2147483647;
    return $semilla % $tope;
}

function porClave(array $a, array $b): int { return strcmp($a[0], $b[0]); }

// @parte hash
// Cubetas con listas. Cuando hay más de 3 claves por cada 4 cubetas, el doble de cubetas
class Hash {
    public array $cubetas;
    public int $cuantas = 0;
    public int $miradas = 0;

    function __construct() { $this->cubetas = array_fill(0, 8, []); }

    function cubeta(string $clave): int {
        $h = 0;
        foreach (str_split($clave) as $c) $h = ($h * 31 + ord($c)) % 1000003;
        return $h % count($this->cubetas);
    }

    // Su cubeta y su lugar en ella; sin lugar, si no está
    function busca(string $clave): array {
        $c = $this->cubeta($clave);
        foreach ($this->cubetas[$c] as $i => $pareja) {
            $this->miradas++;
            if ($pareja[0] === $clave) return [$c, $i];
        }
        return [$c, null];
    }

    function pon(string $clave, string $valor): void {
        [$c, $i] = $this->busca($clave);
        if ($i !== null) {
            $this->cubetas[$c][$i][1] = $valor;
            return;
        }
        $this->cubetas[$c][] = [$clave, $valor];
        if (++$this->cuantas * 4 > count($this->cubetas) * 3) {
            $todas = array_merge(...$this->cubetas);
            $this->cubetas = array_fill(0, 2 * count($this->cubetas), []);
            foreach ($todas as $p) $this->cubetas[$this->cubeta($p[0])][] = $p; // cada una puede cambiar de cubeta
        }
    }

    function dame(string $clave): ?string {
        [$c, $i] = $this->busca($clave);
        return $i === null ? null : $this->cubetas[$c][$i][1];
    }

    function borra(string $clave): bool {
        [$c, $i] = $this->busca($clave);
        if ($i === null) return false;
        array_splice($this->cubetas[$c], $i, 1);
        $this->cuantas--;
        return true;
    }

    // Aquí no hay orden: hay que mirarlas todas
    function rango(string $desde, string $hasta): array {
        $this->miradas += $this->cuantas;
        $sale = array_filter(array_merge(...$this->cubetas), fn($p) => strcmp($desde, $p[0]) <= 0 && strcmp($p[0], $hasta) <= 0);
        usort($sale, porClave(...));
        return $sale;
    }

    function datos(): string { return "$this->cuantas claves, " . count($this->cubetas) . ' cubetas, la mas llena ' . max(array_map(count(...), $this->cubetas)); }
    function cierra(): void {}
    function trabajo(): int { return $this->miradas; }
}
// @fin

// @parte skip
class Nodo {
    public array $sigue = [null]; // un siguiente por nivel
    function __construct(public string $clave, public string $valor) {}
}

// Lista ordenada con atajos
class Skip {
    public Nodo $cabeza;
    public int $cuantas = 0;
    public int $miradas = 0;

    function __construct() { $this->cabeza = new Nodo('', ''); }

    // En cada nivel, el último nodo con clave menor
    function antes(string $clave): array {
        $sale = [];
        $nodo = $this->cabeza;
        for ($nivel = count($this->cabeza->sigue) - 1; $nivel >= 0; $nivel--) {
            while ($otro = $nodo->sigue[$nivel]) {
                $this->miradas++;
                if (strcmp($otro->clave, $clave) >= 0) break;
                $nodo = $otro;
            }
            $sale[$nivel] = $nodo;
        }
        return $sale;
    }

    function busca(string $clave): ?Nodo {
        $nodo = $this->antes($clave)[0]->sigue[0];
        return $nodo?->clave === $clave ? $nodo : null;
    }

    function pon(string $clave, string $valor): void {
        $previos = $this->antes($clave);
        $nodo = $previos[0]->sigue[0];
        if ($nodo?->clave === $clave) {
            $nodo->valor = $valor;
            return;
        }
        $alto = 1;
        while ($alto < 16 && azar(2)) $alto++; // cara o cruz para subir un nivel
        $nuevo = new Nodo($clave, $valor);
        for ($nivel = 0; $nivel < $alto; $nivel++) {
            $previo = $previos[$nivel] ?? $this->cabeza;
            $nuevo->sigue[$nivel] = $previo->sigue[$nivel] ?? null;
            $previo->sigue[$nivel] = $nuevo;
        }
        $this->cuantas++;
    }

    function dame(string $clave): ?string { return $this->busca($clave)?->valor; }

    function borra(string $clave): bool {
        $nodo = $this->busca($clave);
        if (!$nodo) return false;
        $previos = $this->antes($clave);
        foreach ($nodo->sigue as $nivel => $otro) $previos[$nivel]->sigue[$nivel] = $otro;
        $this->cuantas--;
        return true;
    }
    // @fin

    // @parte rango
    // Se busca la primera y se sigue por el nivel de abajo
    function rango(string $desde, string $hasta): array {
        $sale = [];
        for ($nodo = $this->antes($desde)[0]->sigue[0]; $nodo && strcmp($nodo->clave, $hasta) <= 0; $nodo = $nodo->sigue[0]) {
            $this->miradas++;
            $sale[] = [$nodo->clave, $nodo->valor];
        }
        return $sale;
    }
    // @fin

    function datos(): string { return "$this->cuantas claves, " . count($this->cabeza->sigue) . ' niveles'; }
    function cierra(): void {}
    function trabajo(): int { return $this->miradas; }
}

// @parte pagina
const LARGO_CLAVE = 15, LARGO_VALOR = 31; // y un byte más, que dice cuánto se usa

// Una página. En una hoja, valores y la hoja siguiente. En un nodo interno, hijos
class Pagina {
    public bool $sucio = true;
    function __construct(public int $numero, public bool $hoja, public array $claves = [], public array $valores = [], public array $hijos = [], public int $sigue = 0) {}
}

function ponTexto(string $texto, int $largo): string { return pack("Ca$largo", strlen($texto), $texto); }
function leeTexto(string $b, int $donde): string { return substr($b, $donde + 1, ord($b[$donde])); }

function aBytes(Pagina $n, int $tamano): string {
    $b = pack('CnNx', $n->hoja, count($n->claves), $n->hoja ? $n->sigue : $n->hijos[0]); // 1 + 2 + 4 bytes, y uno de relleno
    foreach ($n->claves as $i => $clave) {
        $b .= ponTexto($clave, LARGO_CLAVE) . ($n->hoja ? ponTexto($n->valores[$i], LARGO_VALOR) : pack('N', $n->hijos[$i + 1]));
    }
    return str_pad($b, $tamano, "\0");
}

function deBytes(int $numero, string $b): Pagina {
    ['hoja' => $hoja, 'cuantas' => $cuantas, 'otro' => $otro] = unpack('Choja/ncuantas/Notro', $b);
    $n = $hoja ? new Pagina($numero, true, sigue: $otro) : new Pagina($numero, false, hijos: [$otro]);
    $n->sucio = false;
    for ($i = 0; $i < $cuantas; $i++) {
        $donde = 8 + $i * ($hoja ? 48 : 20);
        $n->claves[] = leeTexto($b, $donde);
        if ($hoja) $n->valores[] = leeTexto($b, $donde + 16);
        else $n->hijos[] = unpack('N', $b, $donde + 16)[1];
    }
    return $n;
}
// @fin

// @parte cache
// El archivo, partido en páginas iguales, con las últimas usadas en memoria
class Paginas {
    public array $memoria = []; // de la más olvidada a la más reciente
    public int $leidas = 0;

    function __construct(public $archivo, public int $tamano, public int $caben) {}

    function lee(int $numero): Pagina {
        $n = $this->memoria[$numero] ?? null;
        if (!$n) {
            fseek($this->archivo, $numero * $this->tamano);
            $n = deBytes($numero, fread($this->archivo, $this->tamano));
            $this->leidas++;
        }
        $this->recuerda($n);
        return $n;
    }

    // No escribe todavía: la marca como cambiada
    function guarda(Pagina $n): void {
        $n->sucio = true;
        $this->recuerda($n);
    }

    function recuerda(Pagina $n): void {
        unset($this->memoria[$n->numero]); // quitar y poner la deja la última
        $this->memoria[$n->numero] = $n;
        if (count($this->memoria) <= $this->caben) return;
        $olvidada = $this->memoria[array_key_first($this->memoria)];
        unset($this->memoria[$olvidada->numero]);
        $this->escribe($olvidada);
    }

    function escribe(Pagina $n): void {
        if ($n->sucio) {
            fseek($this->archivo, $n->numero * $this->tamano);
            fwrite($this->archivo, aBytes($n, $this->tamano));
        }
        $n->sucio = false;
    }

    function vacia(): void {
        foreach ($this->memoria as $n) $this->escribe($n);
        $this->memoria = [];
    }
}
// @fin

// @parte arbol
// La primera posición con clave mayor o igual; con pasa, la primera mayor
function posicion(array $claves, string $clave, bool $pasa = false): int {
    $a = 0;
    $b = count($claves);
    while ($a < $b) {
        $m = ($a + $b) >> 1;
        $cual = strcmp($claves[$m], $clave);
        if ($cual < 0 || ($pasa && $cual === 0)) $a = $m + 1;
        else $b = $m;
    }
    return $a;
}

// Árbol B+: los valores, solo en las hojas, y las hojas enlazadas
class Disco {
    public $archivo;
    public int $raiz = 1;
    public int $cuantas = 0;
    public int $usadas = 2; // la página 0 es la portada
    public Paginas $paginas;

    function __construct(string $nombre, int $tamano = 0, int $caben = 64) {
        $this->archivo = fopen($nombre, $tamano ? 'w+b' : 'r+b');
        if ($tamano) {
            $this->paginas = new Paginas($this->archivo, $tamano, $caben);
            $this->paginas->guarda(new Pagina(1, true));
        } else {
            [1 => $tamano, 2 => $this->raiz, 3 => $this->cuantas, 4 => $this->usadas] = unpack('N4', fread($this->archivo, 20), 4);
            $this->paginas = new Paginas($this->archivo, $tamano, $caben);
        }
    }

    function hoja(string $clave): Pagina {
        $n = $this->paginas->lee($this->raiz);
        while (!$n->hoja) $n = $this->paginas->lee($n->hijos[posicion($n->claves, $clave, true)]);
        return $n;
    }

    function dame(string $clave): ?string {
        $n = $this->hoja($clave);
        $i = posicion($n->claves, $clave);
        return ($n->claves[$i] ?? null) === $clave ? $n->valores[$i] : null;
    }

    function pon(string $clave, string $valor): void {
        $partido = $this->mete($this->raiz, $clave, $valor);
        if (!$partido) return;
        $arriba = $this->usadas++; // se partió la raíz: el árbol crece por arriba
        $this->paginas->guarda(new Pagina($arriba, false, [$partido[0]], hijos: [$this->raiz, $partido[1]]));
        $this->raiz = $arriba;
    }

    // Si la página se parte, devuelve la clave que sube y la página nueva
    function mete(int $numero, string $clave, string $valor): ?array {
        $n = $this->paginas->lee($numero);
        if ($n->hoja) {
            $i = posicion($n->claves, $clave);
            if (($n->claves[$i] ?? null) === $clave) $n->valores[$i] = $valor;
            else {
                array_splice($n->claves, $i, 0, [$clave]);
                array_splice($n->valores, $i, 0, [$valor]);
                $this->cuantas++;
            }
        } else {
            $i = posicion($n->claves, $clave, true);
            $partido = $this->mete($n->hijos[$i], $clave, $valor);
            if (!$partido) return null;
            array_splice($n->claves, $i, 0, [$partido[0]]);
            array_splice($n->hijos, $i + 1, 0, [$partido[1]]);
        }
        $caben = intdiv($this->paginas->tamano - 8, $n->hoja ? 48 : 20);
        $sale = count($n->claves) > $caben ? $this->parte($n) : null;
        $this->paginas->guarda($n);
        return $sale;
    }

    function parte(Pagina $n): array {
        $m = count($n->claves) >> 1;
        $nueva = $this->usadas++;
        $otras = array_splice($n->claves, $m); // array_splice corta $n->claves y devuelve lo cortado
        $sube = $otras[0];
        if ($n->hoja) { // en las hojas, la que sube también se queda
            $this->paginas->guarda(new Pagina($nueva, true, $otras, array_splice($n->valores, $m), sigue: $n->sigue));
            $n->sigue = $nueva;
        } else $this->paginas->guarda(new Pagina($nueva, false, array_slice($otras, 1), hijos: array_splice($n->hijos, $m + 1)));
        return [$sube, $nueva];
    }

    // Se quita de su hoja. Las páginas no se juntan, aunque queden vacías
    function borra(string $clave): bool {
        $n = $this->hoja($clave);
        $i = posicion($n->claves, $clave);
        if (($n->claves[$i] ?? null) !== $clave) return false;
        array_splice($n->claves, $i, 1);
        array_splice($n->valores, $i, 1);
        $this->cuantas--;
        $this->paginas->guarda($n);
        return true;
    }

    function altura(): int {
        $alto = 1;
        for ($n = $this->paginas->lee($this->raiz); !$n->hoja; $n = $this->paginas->lee($n->hijos[0])) $alto++;
        return $alto;
    }

    function cierra(): void {
        $this->paginas->vacia();
        $tamano = $this->paginas->tamano;
        fseek($this->archivo, 0);
        fwrite($this->archivo, str_pad(pack('a4N4', 'DA8', $tamano, $this->raiz, $this->cuantas, $this->usadas), $tamano, "\0"));
        fclose($this->archivo);
    }
    // @fin

    // @parte rango_disco
    // Se baja una vez y se sigue de hoja en hoja
    function rango(string $desde, string $hasta): array {
        $sale = [];
        for ($n = $this->hoja($desde); ; $n = $this->paginas->lee($n->sigue)) {
            foreach ($n->claves as $i => $clave) {
                if (strcmp($clave, $hasta) > 0) return $sale;
                if (strcmp($clave, $desde) >= 0) $sale[] = [$clave, $n->valores[$i]];
            }
            if (!$n->sigue) return $sale;
        }
    }
    // @fin

    function datos(): string { return "$this->cuantas claves, altura {$this->altura()}, $this->usadas paginas de {$this->paginas->tamano}"; }
    function trabajo(): int { return $this->paginas->leidas; }
}

function clavesAlAzar(int $n, int $tope = 1000000): array {
    $sale = [];
    for ($i = 0; $i < $n; $i++) $sale[] = sprintf('k%06d', azar($tope));
    return $sale;
}
const TEMPORAL = 'temporal.db';

// @parte prueba_cache
// De cada 5 búsquedas, 4 son de unas pocas claves muy pedidas
function pruebaCache(int $n): string {
    $disco = new Disco(TEMPORAL, 512);
    $claves = clavesAlAzar($n);
    foreach ($claves as $clave) $disco->pon($clave, 'v');
    $pide = $sale = [];
    for ($i = 0; $i < 2000; $i++) $pide[] = $claves[azar(5) ? azar(intdiv($n, 50)) : azar($n)];
    foreach ([2, 8, 32, 128] as $caben) {
        $disco->paginas->vacia();
        [$disco->paginas->caben, $disco->paginas->leidas] = [$caben, 0];
        foreach ($pide as $clave) $disco->dame($clave);
        $sale[] = "cache $caben: {$disco->paginas->leidas} leidas";
    }
    $disco->cierra();
    unlink(TEMPORAL);
    return implode("\n", $sale);
}
// @fin

// @parte compara
function compara(int $n): string {
    $claves = clavesAlAzar($n);
    $pide = $sale = [];
    for ($i = 0; $i < 1000; $i++) $pide[] = $claves[azar($n)];
    $orden = array_unique($claves);
    sort($orden);
    $medio = count($orden) >> 1;
    foreach (['hash' => new Hash(), 'skip' => new Skip(), 'disco' => new Disco(TEMPORAL, 4096, 8)] as $nombre => $almacen) {
        foreach ($claves as $clave) $almacen->pon($clave, 'v');
        $antes = $almacen->trabajo();
        foreach ($pide as $clave) $almacen->dame($clave);
        $despues = $almacen->trabajo();
        $almacen->rango($orden[$medio], $orden[$medio + 99]);
        $que = $nombre === 'disco' ? 'paginas' : 'claves';
        $sale[] = "$nombre: 1000 busquedas " . $despues - $antes . " $que, rango " . $almacen->trabajo() - $despues . " $que";
        $almacen->cierra();
    }
    unlink(TEMPORAL);
    return implode("\n", $sale);
}
// @fin

// @parte azar
function pruebaAzar(int $n): string {
    foreach (['hash', 'skip', 'disco'] as $nombre) {
        $almacen = match ($nombre) { 'hash' => new Hash(), 'skip' => new Skip(), 'disco' => new Disco(TEMPORAL, 256, 3) };
        $espejo = [];
        for ($vez = 0; $vez < $n; $vez++) {
            [$clave] = clavesAlAzar(1, 150);
            $que = azar(20);
            $bien = true;
            if ($que < 11) {
                $almacen->pon($clave, "v$vez");
                $espejo[$clave] = "v$vez";
            } elseif ($que < 15) {
                $bien = $almacen->borra($clave) === isset($espejo[$clave]);
                unset($espejo[$clave]);
            } elseif ($que < 18) $bien = $almacen->dame($clave) === ($espejo[$clave] ?? null);
            elseif ($que === 18) {
                [$hasta] = clavesAlAzar(1, 150);
                $quiero = [];
                foreach ($espejo as $k => $v) if (strcmp($clave, $k) <= 0 && strcmp($k, $hasta) <= 0) $quiero[] = [$k, $v];
                usort($quiero, porClave(...));
                $bien = $almacen->rango($clave, $hasta) === $quiero;
            } elseif ($nombre === 'disco') { // cerrar y volver a abrir no debe cambiar nada
                $almacen->cierra();
                $almacen = new Disco(TEMPORAL, 0, 3);
            }
            if (!$bien || $almacen->cuantas !== count($espejo)) return "falla $nombre en la $vez: $clave";
        }
        $almacen->cierra();
    }
    unlink(TEMPORAL);
    return 'bien';
}
// @fin

// @parte mide
function mide(int $n): string {
    $claves = clavesAlAzar($n);
    $sale = [];
    foreach (['hash', 'skip', 'disco'] as $nombre) {
        $almacen = match ($nombre) { 'hash' => new Hash(), 'skip' => new Skip(), 'disco' => new Disco(TEMPORAL, 4096) };
        $t0 = hrtime(true);
        foreach ($claves as $clave) $almacen->pon($clave, 'v');
        $t1 = hrtime(true);
        foreach ($claves as $clave) $almacen->dame($clave);
        $t2 = hrtime(true);
        $almacen->cierra();
        $sale[] = sprintf('%s: guardar %.0f ms, buscar %.0f ms', $nombre, ($t1 - $t0) / 1e6, ($t2 - $t1) / 1e6);
    }
    unlink(TEMPORAL);
    return implode("\n", $sale);
}
// @fin

$almacen = null;
$conSemilla = fn(callable $hace) => function (array $a) use ($hace) {
    $GLOBALS['semilla'] = (int) $a[0];
    return $hace((int) $a[1]);
};
$ordenes = [
    'crea' => function (array $a) use (&$almacen) {
        $GLOBALS['semilla'] = 2026; // los niveles de la skip list, siempre iguales
        $almacen = match ($a[0]) { 'hash' => new Hash(), 'skip' => new Skip(), 'disco' => new Disco($a[1], (int) $a[2]) };
    },
    'abre' => function (array $a) use (&$almacen) { $almacen = new Disco($a[0]); },
    'cierra' => function () use (&$almacen) { $almacen->cierra(); },
    'pon' => function (array $a) use (&$almacen) {
        $clave = array_shift($a);
        $valor = implode(' ', $a);
        if ($almacen instanceof Disco && (strlen($clave) > LARGO_CLAVE || strlen($valor) > LARGO_VALOR)) return 'no cabe';
        $almacen->pon($clave, $valor);
    },
    'dame' => function (array $a) use (&$almacen) { return $almacen->dame($a[0]) ?? 'no esta'; },
    'borra' => function (array $a) use (&$almacen) { return $almacen->borra($a[0]) ? 'si' : 'no'; },
    'rango' => function (array $a) use (&$almacen) { return implode("\n", array_map(fn($p) => "$p[0] $p[1]", $almacen->rango($a[0], $a[1]))) ?: 'ninguna'; },
    'datos' => function () use (&$almacen) { return $almacen->datos(); },
    'cache' => $conSemilla('pruebaCache'),
    'compara' => $conSemilla('compara'),
    'azar' => $conSemilla('pruebaAzar'),
    'mide' => $conSemilla('mide'),
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = (string) $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\n";
}
