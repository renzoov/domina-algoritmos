<?php

// @mostrar
function puntos(array $red): array
{
    $entra = $bajo = array_fill(0, count($red), 0);
    [$reloj, $criticos] = [0, []];
    $baja = function (int $x, int $padre) use (&$baja, &$entra, &$bajo, &$reloj, &$criticos, $red): void {
        $entra[$x] = $bajo[$x] = ++$reloj;
        $hijos = 0;
        foreach ($red[$x] as $v) {
            if ($entra[$v]) {
                $bajo[$x] = min($bajo[$x], $entra[$v]);
                continue;
            }
            $hijos++;
            $baja($v, $x);
            $bajo[$x] = min($bajo[$x], $bajo[$v]);
            if ($padre !== -1 && $bajo[$v] >= $entra[$x]) $criticos[$x] = true; // v no puede saltarse a x
        }
        if ($padre === -1 && $hijos > 1) $criticos[$x] = true; // la raíz une varias ramas
    };
    foreach (array_keys($red) as $x) if (!$entra[$x]) $baja($x, -1);
    ksort($criticos);
    return array_keys($criticos);
}
// @fin

$g = [[1, 2], [0, 2, 3], [0, 1], [1, 4, 5], [3, 5], [3, 4, 6], [5]];
echo implode(' ', puntos($g)), "\n";
