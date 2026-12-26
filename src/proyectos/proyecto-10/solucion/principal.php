<?php
// Planificador de tareas: solución.

// El montículo que trae PHP, con el orden que se le diga: sale antes el que orden() ponga delante
class Monticulo extends SplHeap {
    function __construct(private Closure $orden, array $xs = []) { foreach ($xs as $x) $this->insert($x); }
    protected function compare(mixed $a, mixed $b): int { return ($this->orden)($b, $a); }
}

// Los nombres guardados como claves, en orden. PHP convierte la clave "7" en un número: aquí vuelve a ser texto
function nombres(array $mapa): array {
    $sale = array_map(strval(...), array_keys($mapa));
    sort($sale, SORT_STRING);
    return $sale;
}

// @parte tareas
class Plan {
    public array $horas = [];
    public array $antes = []; // tarea -> las que van antes

    function tarea(string $nombre, int $horas, array $antes): void {
        $this->horas[$nombre] = $horas;
        $this->antes[$nombre] = array_values(array_unique($antes)); // sin repetir
    }

    function falta(): array {
        return nombres(array_diff_key(array_flip(array_merge(...array_values($this->antes))), $this->horas));
    }

    // Lo mismo al revés: a quién desbloquea cada una
    function despues(): array {
        $sale = array_fill_keys(array_keys($this->horas), []);
        foreach ($this->antes as $t => $xs) foreach ($xs as $a) $sale[$a][] = (string) $t;
        return $sale;
    }
}
// @fin

// @parte orden
// Kahn, con un montículo para que los empates salgan por orden alfabético
function orden(Plan $plan): array {
    $faltan = array_map(count(...), $plan->antes);
    $despues = $plan->despues();
    $sale = [];
    $listas = new Monticulo(strcmp(...), nombres(array_filter($faltan, fn($n) => $n === 0)));
    while (!$listas->isEmpty()) {
        $t = $listas->extract();
        $sale[] = $t;
        foreach ($despues[$t] as $s) if (--$faltan[$s] === 0) $listas->insert($s);
    }
    return $sale; // si faltan tareas, hay un círculo
}

function tandas(Plan $plan): array {
    $numero = $sale = [];
    foreach (orden($plan) as $t) $numero[$t] = max([0, ...array_map(fn($a) => $numero[$a] + 1, $plan->antes[$t])]);
    foreach (nombres($numero) as $t) $sale[$numero[$t]][] = $t;
    ksort($sale);
    return $sale;
}
// @fin

// @parte circulo
// Un círculo, empezando por su primera tarea en orden alfabético, o nada
function circulo(Plan $plan): array {
    $atascadas = array_diff_key($plan->horas, array_flip(orden($plan)));
    if (!$atascadas) return [];
    $camino = [];
    $t = nombres($atascadas)[0];
    while (!in_array($t, $camino, true)) { // una atascada siempre espera a otra atascada
        $camino[] = $t;
        $t = nombres(array_intersect_key(array_flip($plan->antes[$t]), $atascadas))[0];
    }
    $giro = array_slice($camino, array_search($t, $camino, true));
    $k = array_search(nombres(array_flip($giro))[0], $giro, true);
    return [...array_slice($giro, $k), ...array_slice($giro, 0, $k)];
}
// @fin

// @parte critica
// Lo antes que puede empezar cada una, lo más tarde que debe, y el total
function tiempos(Plan $plan): array {
    $pasos = orden($plan);
    $despues = $plan->despues();
    $pronto = $tarde = [];
    $total = 0;
    foreach ($pasos as $t) {
        $pronto[$t] = max([0, ...array_map(fn($a) => $pronto[$a] + $plan->horas[$a], $plan->antes[$t])]);
        $total = max($total, $pronto[$t] + $plan->horas[$t]);
    }
    foreach (array_reverse($pasos) as $t) $tarde[$t] = min([$total, ...array_map(fn($s) => $tarde[$s], $despues[$t])]) - $plan->horas[$t];
    return [$pronto, $tarde, $total];
}

// Una cadena de tareas sin holgura, del principio al final
function critica(Plan $plan): array {
    [$pronto, $tarde, $total] = tiempos($plan);
    $cadena = [];
    $hora = 0;
    foreach (orden($plan) as $t) {
        if ($pronto[$t] !== $tarde[$t] || $pronto[$t] !== $hora) continue;
        if ($cadena && !in_array(end($cadena), $plan->antes[$t], true)) continue;
        $cadena[] = $t;
        $hora += $plan->horas[$t];
    }
    return [$cadena, $total];
}
// @fin

// @parte reparte
// Cuando alguien queda libre, coge la tarea lista más urgente
function reparte(Plan $plan, int $personas): array {
    [, $tarde] = tiempos($plan);
    $despues = $plan->despues();
    $faltan = array_map(count(...), $plan->antes);
    // urgente = la que antes tiene que empezar; si empatan, por orden alfabético
    $listas = new Monticulo(fn($a, $b) => $tarde[$a] <=> $tarde[$b] ?: strcmp($a, $b), nombres(array_filter($faltan, fn($n) => $n === 0)));
    $libres = new Monticulo(fn($a, $b) => $a <=> $b, range(1, $personas));
    $haciendo = new Monticulo(fn($a, $b) => $a[0] <=> $b[0]); // [hora en que acaba, quién, tarea]
    $turnos = [];
    $hora = 0;
    while (!$listas->isEmpty() || !$haciendo->isEmpty()) {
        while (!$listas->isEmpty() && !$libres->isEmpty()) {
            $tarea = $listas->extract();
            $quien = $libres->extract();
            $turnos[] = [$hora, $quien, $tarea];
            $haciendo->insert([$hora + $plan->horas[$tarea], $quien, $tarea]);
        }
        $hora = $haciendo->top()[0]; // salta a la próxima que acaba
        while (!$haciendo->isEmpty() && $haciendo->top()[0] === $hora) {
            [, $quien, $tarea] = $haciendo->extract();
            $libres->insert($quien);
            foreach ($despues[$tarea] as $s) if (--$faltan[$s] === 0) $listas->insert($s);
        }
    }
    return [$turnos, $hora];
}
// @fin

// @parte huecos
// Une los que se pisan o se tocan
function junta(array $ratos): array {
    $sale = [];
    usort($ratos, fn($x, $y) => $x[0] <=> $y[0]);
    foreach ($ratos as [$a, $b]) {
        $u = count($sale) - 1;
        if ($u >= 0 && $a <= $sale[$u][1]) $sale[$u][1] = max($sale[$u][1], $b);
        else $sale[] = [$a, $b];
    }
    return $sale;
}

function huecos(array $ocupado, int $desde, int $hasta): array {
    $sale = [];
    foreach (junta($ocupado) as [$a, $b]) {
        if ($a > $desde && $desde < $hasta) $sale[] = [$desde, min($a, $hasta)];
        $desde = max($desde, $b);
    }
    if ($desde < $hasta) $sale[] = [$desde, $hasta];
    return $sale;
}
// @fin

// @parte calendario
// De horas de trabajo a horas del calendario: se saltan los ratos ocupados
function alReloj(array $ocupado, int $hora, bool $acaba = false): int {
    foreach (junta($ocupado) as [$a, $b]) {
        if ($hora < $a || ($acaba && $hora === $a)) break; // lo que acaba justo al empezar un rato ocupado, acaba ahí
        $hora += $b - $a;
    }
    return $hora;
}
// @fin

$semilla = 0;
function dado(int $tope): int {
    global $semilla;
    $semilla = $semilla * 48271 % 2147483647;
    return $semilla % $tope;
}

// @parte azar
function pruebaAzar(int $n): string {
    for ($vez = 0; $vez < $n; $vez++) {
        $plan = new Plan();
        $cuantas = 1 + dado(6);
        for ($i = 0; $i < $cuantas; $i++) { // casi siempre se mira atrás; a veces, a cualquiera
            $tope = dado(8) === 0 ? $cuantas : $i;
            $horas = 1 + dado(9);
            $antes = [];
            for ($k = dado(3); $k > 0; $k--) if ($tope) $antes[] = 't' . dado($tope);
            $plan->tarea("t$i", $horas, $antes);
        }
        $mal = revisa($plan);
        if ($mal) return "falla $mal: " . json_encode([$plan->horas, $plan->antes]);
    }
    return 'bien';
}

// ¿Va cada tarea detrás de las que necesita?
function vale(Plan $plan, array $pasos): bool {
    $lugar = array_flip($pasos);
    return array_all($pasos, fn($t, $i) => array_all($plan->antes[$t], fn($a) => ($lugar[$a] ?? $i) < $i));
}

function ordenaciones(array $xs): Generator {
    if (!$xs) yield [];
    foreach ($xs as $i => $x) foreach (ordenaciones(array_diff_key($xs, [$i => 0])) as $resto) yield [$x, ...$resto];
}

function sePuede(Plan $plan): bool { // probando todos los órdenes
    foreach (ordenaciones(nombres($plan->horas)) as $pasos) if (vale($plan, $pasos)) return true;
    return false;
}

function revisa(Plan $plan): string {
    $pasos = orden($plan);
    $giro = circulo($plan);
    $sePuede = sePuede($plan);
    if ($sePuede !== (count($pasos) === count($plan->horas)) || !vale($plan, $pasos)) return 'orden';
    if ($sePuede === (bool) $giro) return 'circulo';
    foreach ($giro as $i => $t) if (!in_array($giro[($i + 1) % count($giro)], $plan->antes[$t], true)) return 'circulo';
    if (!$sePuede) return '';
    $trabajo = array_sum($plan->horas);
    [$cadena, $total] = critica($plan);
    if (array_sum(array_map(fn($t) => $plan->horas[$t], $cadena)) !== $total || $total !== reparte($plan, count($plan->horas))[1]) return 'critica';
    [$turnos, $fin] = reparte($plan, 2);
    $empieza = array_column($turnos, 0, 2); // tarea -> hora
    $acaba = fn($t) => $empieza[$t] + $plan->horas[$t];
    foreach ($turnos as [$hora, , $tarea]) {
        if (count(array_filter($pasos, fn($t) => $empieza[$t] <= $hora && $hora < $acaba($t))) > 2) return 'reparte';
        foreach ($plan->antes[$tarea] as $a) if ($acaba($a) > $hora) return 'reparte';
    }
    if (reparte($plan, 1)[1] !== $trabajo || $fin < max($total, $trabajo / 2) || $fin > $trabajo) return 'reparte';
    $ocupado = $libres = [];
    for ($k = dado(5); $k > 0; $k--) {
        $a = dado(20);
        $ocupado[] = [$a, $a + 1 + dado(5)];
    }
    for ($h = 0; $h < 24; $h++) if (!array_any($ocupado, fn($r) => $r[0] <= $h && $h < $r[1])) $libres[] = $h;
    $sale = [];
    foreach (huecos($ocupado, 0, 24) as [$a, $b]) array_push($sale, ...range($a, $b - 1));
    if ($sale !== $libres) return 'huecos';
    return array_any($libres, fn($h, $i) => alReloj($ocupado, $i) !== $h) ? 'calendario' : '';
}
// @fin

$plan = new Plan();
$ocupado = [];

// Antes de calcular nada, comprueba que el plan se pueda hacer
$conPlan = fn(callable $hace) => function (array $a) use ($hace) {
    global $plan;
    if ($falta = $plan->falta()) return 'falta definir: ' . implode(' ', $falta);
    $giro = circulo($plan);
    return $giro ? 'circulo: ' . implode(' <- ', [...$giro, $giro[0]]) : $hace($plan, $a);
};
function enTurnos(Plan $plan, int $personas, callable $reloj): string {
    [$turnos, $fin] = reparte($plan, $personas);
    $sale = array_map(fn($t) => $reloj($t[0], false) . '-' . $reloj($t[0] + $plan->horas[$t[2]], true) . " persona $t[1]: $t[2]", $turnos);
    return implode("\n", [...$sale, 'acaba en ' . $reloj($fin, true)]);
}
$ordenes = [
    'carga' => function (array $a) use (&$plan, &$ocupado) {
        [$plan, $ocupado] = [new Plan(), []];
        foreach (file($a[0]) as $linea) haz($linea);
        return count($plan->horas) . ' tareas, ' . array_sum($plan->horas) . ' horas';
    },
    'tarea' => function (array $a) use (&$plan) { $plan->tarea($a[0], (int) $a[1], array_slice($a, 2)); },
    'falta' => function () use (&$plan) { return implode(' ', $plan->falta()) ?: 'nada'; },
    'orden' => $conPlan(fn($plan) => implode(' ', orden($plan))),
    'tandas' => $conPlan(fn($plan) => implode("\n", array_map(fn($t) => implode(' ', $t), tandas($plan)))),
    'circulo' => $conPlan(fn() => 'ninguno'),
    'critica' => $conPlan(function ($plan) {
        [$cadena, $total] = critica($plan);
        return "$total horas: " . implode(' ', $cadena);
    }),
    'holgura' => $conPlan(function ($plan) {
        [$pronto, $tarde] = tiempos($plan);
        return implode("\n", array_map(fn($t) => "$t $pronto[$t] $tarde[$t] sobra " . $tarde[$t] - $pronto[$t], orden($plan)));
    }),
    'reparte' => $conPlan(fn($plan, $a) => enTurnos($plan, (int) $a[0], fn($hora) => $hora)),
    'ocupado' => function (array $a) use (&$ocupado) { $ocupado[] = [(int) $a[0], (int) $a[1]]; },
    'huecos' => function (array $a) use (&$ocupado) { return implode("\n", array_map(fn($r) => "$r[0]-$r[1]", huecos($ocupado, (int) $a[0], (int) $a[1]))) ?: 'ninguno'; },
    'calendario' => $conPlan(fn($plan, $a) => enTurnos($plan, (int) $a[0], fn($hora, $acaba) => alReloj($GLOBALS['ocupado'], $hora, $acaba))),
    'azar' => function (array $a) { $GLOBALS['semilla'] = (int) $a[0]; return pruebaAzar((int) $a[1]); },
];
function haz(string $linea): string {
    global $ordenes;
    $args = preg_split('/\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    return $args ? (string) $ordenes[array_shift($args)]($args) : '';
}

while (($linea = fgets(STDIN)) !== false) {
    $sale = haz($linea);
    if ($sale !== '') echo $sale, "\n";
}
