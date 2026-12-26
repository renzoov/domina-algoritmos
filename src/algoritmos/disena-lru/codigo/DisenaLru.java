// @mostrar
class CacheLRU<K, V> extends LinkedHashMap<K, V> {
    private final int cabe;

    CacheLRU(int cabe) {
        super(16, 0.75f, true); // true: en orden de uso, no de llegada
        this.cabe = cabe;
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> masAntiguo) {
        return size() > cabe; // Java pregunta después de cada put
    }
}
// @fin

void main() {
    var c = new CacheLRU<String, Integer>(2);
    c.put("a", 1);
    c.put("b", 2);
    c.get("a");
    c.put("c", 3);
    IO.println(String.join(" ", Stream.of("a", "b", "c").map(k -> c.get(k) == null ? "no" : "" + c.get(k)).toList()));
}
