// Historia H3.1 - Lista doblemente enlazada. Escríbela a mano (sin IA que la genere).
// Cada nodo conoce a su anterior y a su siguiente. Úsala para el historial o la
// secuencia de tu producto (ej.: cola de reproducción, historial de un paciente).
//
// Pista: guarda referencias a `head` (primero) y `tail` (último) y un contador.
// Completa los métodos y activa las pruebas en tests/unit/structures.test.ts.

interface ListNode<T> {
  value: T;
  prev: ListNode<T> | null;
  next: ListNode<T> | null;
}

export class DoublyLinkedList<T> {
  private head: ListNode<T> | null = null;
  private tail: ListNode<T> | null = null;
  private count = 0;

  append(value: T): void {
    const node: ListNode<T> = { value, prev: this.tail, next: null };
    if (!this.tail) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.count++;
  }

  prepend(value: T): void {
    const node: ListNode<T> = { value, prev: null, next: this.head };
    if (!this.head) {
      this.head = node;
      this.tail = node;
    } else {
      this.head.prev = node;
      this.head = node;
    }
    this.count++;
  }

  removeAt(index: number): T | undefined {
    if (index < 0 || index >= this.count) return undefined;

    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current ? current.next : null;
    }

    if (!current) return undefined;

    if (current.prev) {
      current.prev.next = current.next;
    } else {
      this.head = current.next;
    }

    if (current.next) {
      current.next.prev = current.prev;
    } else {
      this.tail = current.prev;
    }

    this.count--;
    return current.value;
  }

  get size(): number {
    return this.count;
  }

  toArray(): T[] {
    const result: T[] = [];
    let current = this.head;
    while (current) {
      result.push(current.value);
      current = current.next;
    }
    return result;
  }
}
