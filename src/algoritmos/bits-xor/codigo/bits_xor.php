<?php

// @mostrar
function sinPareja(array $xs): int
{
    $r = 0;
    foreach ($xs as $x) $r ^= $x; // los iguales se anulan
    return $r;
}
// @fin

$xs = [4, 7, 9, 7, 4];
echo sinPareja($xs), "\n";
