<?php

// @mostrar
function moldes(string $p): array // masa → *asa, m*sa, ma*a, mas*
{
    return array_map(fn($i) => substr_replace($p, '*', $i, 1), range(0, strlen($p) - 1));
}

function escalera(string $desde, string $hasta, array $palabras): int
{
    $grupos = [];
    foreach ($palabras as $p) foreach (moldes($p) as $m) $grupos[$m][] = $p;
    $cola = [$desde];
    $largo = [$desde => 1]; // las vistas, con su lugar en la escalera
    for ($i = 0; $i < count($cola); $i++) {
        $p = $cola[$i];
        if ($p === $hasta) return $largo[$p];
        foreach (moldes($p) as $m) {
            foreach ($grupos[$m] ?? [] as $otra) {
                if (isset($largo[$otra])) continue;
                $largo[$otra] = $largo[$p] + 1;
                $cola[] = $otra;
            }
            unset($grupos[$m]); // cada molde se usa una sola vez
        }
    }
    return 0;
}
// @fin

echo escalera('masa', 'peso', ['casa', 'cosa', 'mesa', 'pesa', 'coso', 'peso']), "\n";
