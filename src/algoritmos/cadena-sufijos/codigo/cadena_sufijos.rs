// @mostrar
fn arreglo_de_sufijos(t: &str) -> Vec<usize> {
    let mut s: Vec<usize> = (0..t.len()).collect();
    s.sort_by_key(|&i| &t[i..]); // posiciones, ordenadas por su sufijo
    s
}

fn buscar(t: &str, sufijos: &[usize], patron: &str) -> Vec<usize> {
    let trozo = |i: usize| &t[i..t.len().min(i + patron.len())];
    // partition_point es una búsqueda binaria: cuántos hay antes del cambio
    let desde = sufijos.partition_point(|&i| trozo(i) < patron);
    let hasta = sufijos.partition_point(|&i| trozo(i) <= patron);
    let mut donde = sufijos[desde..hasta].to_vec(); // los que empiezan por el patrón están juntos
    donde.sort();
    donde
}
// @fin

fn main() {
    let t = "banana";
    let s = arreglo_de_sufijos(t);
    let une = |v: &[usize]| v.iter().map(|x| x.to_string()).collect::<Vec<_>>().join(" ");
    println!("{}", une(&s));
    println!("{}", une(&buscar(t, &s, "ana")));
}
