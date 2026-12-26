// El punto de partida de un proyecto en los 8 lenguajes: lee órdenes, una por línea, y llama a una función por orden.
import type { Lenguaje } from '../data/lenguajes';

export interface Orden { nombre: string; uso: string; que: string }
export interface Proyecto { titulo: string; resumen: string; ordenes: Orden[] }

export const PROGRAMA: Record<Lenguaje, { archivo: string; corre: string }> = {
  python: { archivo: 'principal.py', corre: 'python principal.py' },
  javascript: { archivo: 'principal.mjs', corre: 'node principal.mjs' },
  typescript: { archivo: 'principal.ts', corre: 'node principal.ts' },
  java: { archivo: 'Principal.java', corre: 'java Principal.java' },
  csharp: { archivo: 'principal.cs', corre: 'dotnet run principal.cs' },
  go: { archivo: 'principal.go', corre: 'go run principal.go' },
  rust: { archivo: 'principal.rs', corre: './principal' },
  php: { archivo: 'principal.php', corre: 'php principal.php' },
};
const nombre = (n: string) => n.replace(/-(\w)/g, (_, x: string) => x.toUpperCase());
const pascal = (n: string) => nombre(n)[0].toUpperCase() + nombre(n).slice(1);
const serpiente = (n: string) => n.replaceAll('-', '_');

export function base(l: Lenguaje, { titulo, ordenes }: Proyecto): string {
  const c = l === 'python' ? '#' : '//', cab = `${c} ${titulo}: punto de partida.\n${c} Cada línea de la entrada es una orden. Rellena una función por orden.\n${c} Lo que devuelvas se escribe tal cual; si no hay nada que decir, devuelve un texto vacío.`;
  const f = (hace: (o: Orden) => string, une = '\n\n') => ordenes.map(hace).join(une);
  return ({
    python: () => `${cab}
import sys


${f((o) => `def orden_${serpiente(o.nombre)}(args):\n    # ${o.uso}: ${o.que}\n    return "falta: ${o.nombre}"`, '\n\n\n')}


ORDENES = {
${f((o) => `    "${o.nombre}": orden_${serpiente(o.nombre)},`, '\n')}
}

for linea in sys.stdin.read().splitlines():
    partes = linea.split()
    if partes:
        sale = ORDENES[partes[0]](partes[1:])
        if sale:
            print(sale)`,
    javascript: () => `${cab}
import { readFileSync } from 'node:fs';

const ordenes = {
${f((o) => `  // ${o.uso}: ${o.que}\n  '${o.nombre}': (args) => 'falta: ${o.nombre}',`)}
};

for (const linea of readFileSync(0, 'utf8').split(/\\r?\\n/)) {
  const [orden, ...args] = linea.trim().split(/\\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}`,
    typescript: () => `${cab}
import { readFileSync } from 'node:fs';

const ordenes: Record<string, (args: string[]) => string> = {
${f((o) => `  // ${o.uso}: ${o.que}\n  '${o.nombre}': (args) => 'falta: ${o.nombre}',`)}
};

for (const linea of readFileSync(0, 'utf8').split(/\\r?\\n/)) {
  const [orden, ...args] = linea.trim().split(/\\s+/);
  if (!orden) continue;
  const sale = ordenes[orden](args);
  if (sale) console.log(sale);
}`,
    java: () => `${cab}
${f((o) => `// ${o.uso}: ${o.que}\nString ${nombre(`orden-${o.nombre}`)}(String[] args) {\n    return "falta: ${o.nombre}";\n}`)}

String haz(String orden, String[] args) {
    return switch (orden) {
${f((o) => `        case "${o.nombre}" -> ${nombre(`orden-${o.nombre}`)}(args);`, '\n')}
        default -> "no conozco esa orden";
    };
}

void main() throws IOException {
    var entra = new BufferedReader(new InputStreamReader(System.in, "UTF-8"));
    for (String linea; (linea = entra.readLine()) != null; ) {
        if (linea.isBlank()) continue;
        String[] partes = linea.strip().split("\\\\s+");
        String sale = haz(partes[0], Arrays.copyOfRange(partes, 1, partes.length));
        if (!sale.isEmpty()) IO.println(sale);
    }
}`,
    csharp: () => `${cab}
while (Console.ReadLine() is string linea)
{
    var partes = linea.Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (partes.Length == 0) continue;
    var args2 = partes[1..];
    string sale = partes[0] switch
    {
${f((o) => `        "${o.nombre}" => ${pascal(`orden-${o.nombre}`)}(args2),`, '\n')}
        _ => "no conozco esa orden",
    };
    if (sale != "") Console.WriteLine(sale);
}

${f((o) => `// ${o.uso}: ${o.que}\nstatic string ${pascal(`orden-${o.nombre}`)}(string[] args) => "falta: ${o.nombre}";`)}`,
    go: () => `${cab}
package main

import (
	"bufio"
	"fmt"
	"os"
	"strings"
)

${f((o) => `// ${o.uso}: ${o.que}\nfunc ${nombre(`orden-${o.nombre}`)}(args []string) string {\n	return "falta: ${o.nombre}"\n}`)}

func main() {
	ordenes := map[string]func([]string) string{
${f((o) => `		"${o.nombre}": ${nombre(`orden-${o.nombre}`)},`, '\n')}
	}
	entra := bufio.NewScanner(os.Stdin)
	entra.Buffer(nil, 1<<24)
	for entra.Scan() {
		partes := strings.Fields(entra.Text())
		if len(partes) == 0 {
			continue
		}
		if sale := ordenes[partes[0]](partes[1:]); sale != "" {
			fmt.Println(sale)
		}
	}
}`,
    rust: () => `${cab}
use std::io::BufRead;

${f((o) => `// ${o.uso}: ${o.que}\nfn orden_${serpiente(o.nombre)}(_args: &[&str]) -> String {\n    "falta: ${o.nombre}".to_string()\n}`)}

fn main() {
    for linea in std::io::stdin().lock().lines() {
        let linea = linea.unwrap();
        let partes: Vec<&str> = linea.split_whitespace().collect();
        if partes.is_empty() {
            continue;
        }
        let sale = match partes[0] {
${f((o) => `            "${o.nombre}" => orden_${serpiente(o.nombre)}(&partes[1..]),`, '\n')}
            _ => "no conozco esa orden".to_string(),
        };
        if !sale.is_empty() {
            println!("{sale}");
        }
    }
}`,
    php: () => `<?php
${cab}

$ordenes = [
${f((o) => `    // ${o.uso}: ${o.que}\n    '${o.nombre}' => fn(array $args) => 'falta: ${o.nombre}',`)}
];

while (($linea = fgets(STDIN)) !== false) {
    $partes = preg_split('/\\s+/', trim($linea), -1, PREG_SPLIT_NO_EMPTY);
    if (!$partes) continue;
    $sale = $ordenes[$partes[0]](array_slice($partes, 1));
    if ($sale !== '') echo $sale, "\\n";
}`,
  } satisfies Record<Lenguaje, () => string>)[l]() + '\n';
}

/** Una prueba: las líneas con «> » son la entrada y las demás, lo que debe salir */
export const entrada = (t: string) => t.split('\n').filter((x) => x.startsWith('> ')).map((x) => x.slice(2)).join('\n') + '\n';
export const salida = (t: string) => t.split('\n').filter((x) => x && !x.startsWith('> ')).join('\n') + '\n';

const PREPARA: Partial<Record<Lenguaje, string>> = { rust: 'rustc --edition=2024 -O principal.rs' };
export const leeme = (l: Lenguaje, p: Proyecto) => `# ${p.titulo}

${p.resumen}

## Cómo empezar

1. Abre \`${PROGRAMA[l].archivo}\`. Ya lee la entrada y reparte las órdenes: solo faltan las funciones.
2. ${PREPARA[l] ? `Compila con \`${PREPARA[l]}\` y ejecuta` : 'Ejecuta'} con \`${PROGRAMA[l].corre}\`. Escribe una orden y pulsa Intro.
3. Pasa las pruebas:
   - Windows: \`powershell -ExecutionPolicy Bypass -File probar.ps1\`
   - Linux y macOS: \`sh probar.sh\`
   - Solo una: añade el principio de su nombre, por ejemplo \`sh probar.sh 1\`

## Las órdenes

${p.ordenes.map((o) => `- \`${o.uso}\`: ${o.que}`).join('\n')}

## Las pruebas

En \`pruebas/\` hay dos archivos por prueba: \`.entrada.txt\`, lo que recibe tu programa, y \`.salida.txt\`, lo que debe escribir.

De Domina Algoritmos. Úsalo y cámbialo como quieras.
`;
export const probarSh = (l: Lenguaje) => `#!/bin/sh
# Pasa las pruebas y dice cuáles fallan
cd "$(dirname "$0")" || exit 1
${PREPARA[l] ? `${PREPARA[l]} || exit 1\n` : ''}mal=0
for e in pruebas/$1*.entrada.txt; do
  n=\${e%.entrada.txt}
  ${PROGRAMA[l].corre} < "$e" | tr -d '\\r' > sale.tmp
  if diff "$n.salida.txt" sale.tmp > cambia.tmp; then echo "bien   $n"; else echo "FALLA  $n"; head -n 8 cambia.tmp; mal=1; fi
done
rm -f sale.tmp cambia.tmp
exit $mal
`;
export const probarPs1 = (l: Lenguaje) => `# Pasa las pruebas y dice cuales fallan
param([string]$cual = '')
Set-Location $PSScriptRoot
$OutputEncoding = [Console]::OutputEncoding = [Console]::InputEncoding = New-Object System.Text.UTF8Encoding $false
${PREPARA[l] ? `${PREPARA[l]}\nif ($LASTEXITCODE) { exit 1 }\n` : ''}$mal = 0
foreach ($e in Get-ChildItem "pruebas/$cual*.entrada.txt") {
  $espera = (Get-Content ($e.FullName -replace 'entrada.txt$', 'salida.txt') -Raw -Encoding UTF8).Replace("\`r", '').TrimEnd()
  $sale = ((Get-Content $e.FullName -Encoding UTF8 | ${PROGRAMA[l].corre}) -join "\`n").Replace("\`r", '').TrimEnd()
  if ($sale -ceq $espera) { Write-Host "bien   $($e.Name)" } else {
    $mal = 1; Write-Host "FALLA  $($e.Name)"
    $a = $espera.Split("\`n"); $b = $sale.Split("\`n")
    for ($i = 0; $i -lt [Math]::Max($a.Length, $b.Length); $i++) { if ($a[$i] -cne $b[$i]) { Write-Host "  linea $($i + 1): esperaba [$($a[$i])] y sale [$($b[$i])]"; break } }
  }
}
exit $mal
`;
