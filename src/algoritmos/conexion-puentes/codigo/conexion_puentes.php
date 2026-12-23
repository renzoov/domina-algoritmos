<?php

// @mostrar
function puentes(array $red): array
{
    $entra = $bajo = array_fill(0, count($red), 0);
    [$reloj, $encontrados] = [0, []];
    $baja = function (int $x, int $padre) use (&$baja, &$entra, &$bajo, &$reloj, &$encontrados, $red): void {
        $entra[$x] = $bajo[$x] = ++$reloj;
        foreach ($red[$x] as $v) {
            if ($v === $padre) continue; // la arista por la que se llegó
            if ($entra[$v]) {
                $bajo[$x] = min($bajo[$x], $entra[$v]); // otro camino hacia arriba
                continue;
            }
            $baja($v, $x);
            $bajo[$x] = min($bajo[$x], $bajo[$v]);
            if ($bajo[$v] > $entra[$x]) $encontrados[] = "$x-$v"; // no se sube ni hasta x
        }
    };
    foreach (array_keys($red) as $x) if (!$entra[$x]) $baja($x, -1);
    return $encontrados;
}
// @fin

$g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];
echo implode(' ', puentes($g)), "\n";
