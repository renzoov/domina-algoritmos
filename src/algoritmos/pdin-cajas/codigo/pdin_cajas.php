<?php

// @mostrar
function cajas(array $medidas): int
{
    usort($medidas, fn($a, $b) => $a[0] <=> $b[0] ?: $b[1] <=> $a[1]); // ancho igual: la más alta, antes
    $finales = []; // $finales[$k]: el menor alto que cierra una fila de $k + 1
    foreach ($medidas as [, $alto]) {
        [$a, $b] = [0, count($finales)];
        while ($a < $b) { // el primer final que no es menor
            $m = intdiv($a + $b, 2);
            if ($finales[$m] < $alto) $a = $m + 1;
            else $b = $m;
        }
        $finales[$a] = $alto; // mejora un final, o alarga
    }
    return count($finales);
}
// @fin

echo cajas([[5, 4], [6, 4], [6, 7], [2, 3], [4, 8]]), "\n";
