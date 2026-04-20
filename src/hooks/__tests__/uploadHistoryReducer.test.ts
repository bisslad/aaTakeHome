import { describe, expect, it } from 'vitest';
import {
  initialHistoryState,
  MAX_ENTRIES,
  uploadHistoryReducer,
} from '../../hooks/uploadHistoryReducer';
import type { HistoryEntry } from '../../types/ocr';

function makeEntry(overrides: Partial<HistoryEntry> = {}): HistoryEntry {
  return {
    id: crypto.randomUUID(),
    docType: 'NCB',
    fileName: 'test.pdf',
    status: 'verified',
    timestamp: Date.now(),
    ...overrides,
  };
}

describe('uploadHistoryReducer', () => {
  it('starts with an empty entries array', () => {
    expect(initialHistoryState.entries).toEqual([]);
  });

  it('adds an entry to the front of the list', () => {
    const entry = makeEntry({ fileName: 'first.pdf' });
    const state = uploadHistoryReducer(initialHistoryState, {
      type: 'ADD_ENTRY',
      payload: entry,
    });
    expect(state.entries).toHaveLength(1);
    expect(state.entries[0].fileName).toBe('first.pdf');
  });

  it('prepends newer entries before older ones', () => {
    const first = makeEntry({ fileName: 'first.pdf' });
    const second = makeEntry({ fileName: 'second.pdf' });

    let state = uploadHistoryReducer(initialHistoryState, {
      type: 'ADD_ENTRY',
      payload: first,
    });
    state = uploadHistoryReducer(state, { type: 'ADD_ENTRY', payload: second });

    expect(state.entries).toHaveLength(2);
    expect(state.entries[0].fileName).toBe('second.pdf');
    expect(state.entries[1].fileName).toBe('first.pdf');
  });

  it(`refuses to add more than ${MAX_ENTRIES} entries`, () => {
    let state = initialHistoryState;
    for (let i = 0; i < MAX_ENTRIES; i++) {
      state = uploadHistoryReducer(state, {
        type: 'ADD_ENTRY',
        payload: makeEntry({ fileName: `file${i}.pdf` }),
      });
    }
    expect(state.entries).toHaveLength(MAX_ENTRIES);

    // Attempt to add one more — should be ignored
    const overflow = makeEntry({ fileName: 'overflow.pdf' });
    const nextState = uploadHistoryReducer(state, {
      type: 'ADD_ENTRY',
      payload: overflow,
    });
    expect(nextState.entries).toHaveLength(MAX_ENTRIES);
    expect(nextState).toBe(state); // same reference — no mutation
  });

  it('clears all entries', () => {
    const entry = makeEntry();
    let state = uploadHistoryReducer(initialHistoryState, {
      type: 'ADD_ENTRY',
      payload: entry,
    });
    state = uploadHistoryReducer(state, { type: 'CLEAR_HISTORY' });
    expect(state.entries).toEqual([]);
  });

  it('returns current state for unknown action types', () => {
    const state = initialHistoryState;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const next = uploadHistoryReducer(state, { type: 'UNKNOWN' } as any);
    expect(next).toBe(state);
  });
});
