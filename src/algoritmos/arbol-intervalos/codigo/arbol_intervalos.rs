// @mostrar
struct ArbolIntervalos {
    c: Vec<[i32; 2]>, // por inicio
    tope: Vec<i32>,   // el final más tardío del subárbol
}

impl ArbolIntervalos {
    fn nuevo(citas: &[[i32; 2]]) -> Self {
        let mut c = citas.to_vec();
        c.sort();
        let mut tope = vec![0; c.len()];
        Self::prepara(&c, &mut tope);
        Self { c, tope }
    }

    // La raíz del tramo es el medio
    fn prepara(c: &[[i32; 2]], tope: &mut [i32]) -> i32 {
        if c.is_empty() {
            return i32::MIN;
        }
        let m = (c.len() - 1) / 2;
        let izq = Self::prepara(&c[..m], &mut tope[..m]);
        let der = Self::prepara(&c[m + 1..], &mut tope[m + 1..]);
        tope[m] = c[m][1].max(izq).max(der);
        tope[m]
    }

    fn chocan(&self, a: i32, b: i32) -> usize {
        Self::cuenta(&self.c, &self.tope, a, b)
    }

    fn cuenta(c: &[[i32; 2]], tope: &[i32], a: i32, b: i32) -> usize {
        if c.is_empty() {
            return 0;
        }
        let m = (c.len() - 1) / 2;
        if tope[m] < a {
            return 0; // aquí todo acaba antes
        }
        let mut n = Self::cuenta(&c[..m], &tope[..m], a, b);
        let [ini, fin] = c[m];
        if ini <= b {
            // si no, a la derecha tampoco
            n += usize::from(fin >= a) + Self::cuenta(&c[m + 1..], &tope[m + 1..], a, b);
        }
        n
    }
}
// @fin

fn main() {
    let mut t = ArbolIntervalos::nuevo(&[[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]]);
    println!("{}", t.chocan(6, 7));
    println!("{}", t.chocan(4, 4));
    println!("{}", t.chocan(13, 13));
}
