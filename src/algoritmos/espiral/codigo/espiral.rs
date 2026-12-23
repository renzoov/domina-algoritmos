use std::io::{self, BufRead};

// @mostrar
// Aquí abajo y derecha señalan una posición después de la última:
// los índices de Rust no pueden ser negativos.
fn espiral(matriz: &[Vec<i32>]) -> Vec<i32> {
    let mut resultado = Vec::new();
    let (mut arriba, mut abajo) = (0, matriz.len());
    let (mut izquierda, mut derecha) = (0, matriz[0].len());
    while arriba < abajo && izquierda < derecha {
        for c in izquierda..derecha {
            resultado.push(matriz[arriba][c]);
        }
        arriba += 1;
        for f in arriba..abajo {
            resultado.push(matriz[f][derecha - 1]);
        }
        derecha -= 1;
        if arriba < abajo {
            for c in (izquierda..derecha).rev() {
                resultado.push(matriz[abajo - 1][c]);
            }
            abajo -= 1;
        }
        if izquierda < derecha {
            for f in (arriba..abajo).rev() {
                resultado.push(matriz[f][izquierda]);
            }
            izquierda += 1;
        }
    }
    resultado
}
// @fin

// Cada línea trae las filas, las columnas y los números de la matriz
fn main() {
    for linea in io::stdin().lock().lines() {
        let numeros: Vec<i32> = linea.unwrap().split_whitespace().map(|n| n.parse().unwrap()).collect();
        let matriz: Vec<Vec<i32>> = numeros[2..].chunks(numeros[1] as usize).map(|f| f.to_vec()).collect();
        let lista = espiral(&matriz);
        println!("{}", lista.iter().map(|n| n.to_string()).collect::<Vec<_>>().join(" "));
    }
}
