// @mostrar
fn sudoku(tablero: &[Vec<usize>]) -> Vec<String> {
    let mut t = tablero.to_vec(); // 0 = vacía
    rellenar(&mut t, 0);
    t.iter().map(|fila| fila.iter().map(|x| x.to_string()).collect()).collect()
}

fn rellenar(t: &mut [Vec<usize>], casilla: usize) -> bool {
    let n = t.len();
    if casilla == n * n {
        return true; // tablero lleno
    }
    let (f, c) = (casilla / n, casilla % n);
    if t[f][c] != 0 {
        return rellenar(t, casilla + 1); // ya venía puesta
    }
    for x in 1..=n {
        if !cabe(t, f, c, x) {
            continue;
        }
        t[f][c] = x; // elegir
        if rellenar(t, casilla + 1) {
            return true; // seguir
        }
        t[f][c] = 0; // deshacer
    }
    false
}

fn cabe(t: &[Vec<usize>], f: usize, c: usize, x: usize) -> bool {
    let lado = t.len().isqrt(); // 2 en el de 4 × 4, 3 en el de 9 × 9
    (0..t.len()).all(|i| {
        let cuadro = t[f - f % lado + i / lado][c - c % lado + i % lado];
        t[f][i] != x && t[i][c] != x && cuadro != x
    })
}
// @fin

fn main() {
    let t = vec![vec![1, 0, 0, 0], vec![0, 0, 3, 0], vec![0, 4, 0, 0], vec![0, 0, 0, 2]];
    println!("{}", sudoku(&t).join(" "));
}
