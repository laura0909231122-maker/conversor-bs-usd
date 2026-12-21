import { describe, it, expect } from 'vitest';
import { UndoRedoStack } from '../../src/shared/structures/undo-redo-stack.js';

describe('UndoRedoStack (H3.2)', () => {
  it('deshace y rehace estados en orden LIFO', () => {
    const history = new UndoRedoStack<number>();
    history.record(100);
    history.record(200);

    const undone = history.undo(300);
    expect(undone).toBe(200);
    expect(history.canRedo()).toBe(true);

    const redone = history.redo(undone!);
    expect(redone).toBe(300);
  });

  it('limpia redoStack al registrar un nuevo cambio', () => {
    const history = new UndoRedoStack<string>();
    history.record('A');
    history.undo('B');
    expect(history.canRedo()).toBe(true);

    history.record('C');
    expect(history.canRedo()).toBe(false);
  });

  it('devuelve undefined si no hay nada que deshacer o rehacer', () => {
    const history = new UndoRedoStack<number>();
    expect(history.undo(10)).toBeUndefined();
    expect(history.redo(10)).toBeUndefined();
  });
});
