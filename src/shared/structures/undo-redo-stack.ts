import { Stack } from './stack.js';

export class UndoRedoStack<T> {
  #undoStack = new Stack<T>();
  #redoStack = new Stack<T>();

  record(state: T): void {
    this.#undoStack.push(state);
    this.#redoStack.clear();
  }

  canUndo(): boolean {
    return !this.#undoStack.isEmpty();
  }

  canRedo(): boolean {
    return !this.#redoStack.isEmpty();
  }

  undo(currentState: T): T | undefined {
    const previous = this.#undoStack.pop();
    if (previous === undefined) return undefined;
    this.#redoStack.push(currentState);
    return previous;
  }

  redo(currentState: T): T | undefined {
    const next = this.#redoStack.pop();
    if (next === undefined) return undefined;
    this.#undoStack.push(currentState);
    return next;
  }

  clear(): void {
    this.#undoStack.clear();
    this.#redoStack.clear();
  }
}
