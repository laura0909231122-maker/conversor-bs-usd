type Entry<V> = [string, V];

export class HashTable<V> {
  #buckets: Entry<V>[][];
  #size = 0;
  readonly #loadFactorThreshold = 0.75;

  constructor(initialCapacity = 64) {
    this.#buckets = Array.from({ length: initialCapacity }, () => []);
  }

  #hash(key: string, capacity: number): number {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++) {
      h ^= key.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0) % capacity;
  }

  #rehash(): void {
    const oldBuckets = this.#buckets;
    const newCapacity = oldBuckets.length * 2;
    this.#buckets = Array.from({ length: newCapacity }, () => []);
    this.#size = 0;

    for (const bucket of oldBuckets) {
      for (const [key, value] of bucket) {
        this.set(key, value);
      }
    }
  }

  set(key: string, value: V): void {
    const idx = this.#hash(key, this.#buckets.length);
    const bucket = this.#buckets[idx];

    for (const entry of bucket) {
      if (entry[0] === key) {
        entry[1] = value;
        return;
      }
    }

    bucket.push([key, value]);
    this.#size++;

    if (this.#size / this.#buckets.length > this.#loadFactorThreshold) {
      this.#rehash();
    }
  }

  get(key: string): V | undefined {
    const idx = this.#hash(key, this.#buckets.length);
    const bucket = this.#buckets[idx];
    for (const [k, v] of bucket) {
      if (k === key) return v;
    }
    return undefined;
  }

  has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  delete(key: string): boolean {
    const idx = this.#hash(key, this.#buckets.length);
    const bucket = this.#buckets[idx];
    const pos = bucket.findIndex(([k]) => k === key);
    if (pos === -1) return false;
    bucket.splice(pos, 1);
    this.#size--;
    return true;
  }

  get size(): number {
    return this.#size;
  }
}
