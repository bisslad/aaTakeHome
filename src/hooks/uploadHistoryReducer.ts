import type { HistoryEntry } from '../types/ocr';

const MAX_ENTRIES = 5;

export interface HistoryState {
  entries: HistoryEntry[];
}

export type HistoryAction =
  | { type: 'ADD_ENTRY'; payload: HistoryEntry }
  | { type: 'REMOVE_ENTRY'; payload: string }
  | { type: 'CLEAR_HISTORY' };

export const initialHistoryState: HistoryState = {
  entries: [],
};

export function uploadHistoryReducer(
  state: HistoryState,
  action: HistoryAction,
): HistoryState {
  switch (action.type) {
    case 'ADD_ENTRY': {
      if (state.entries.length >= MAX_ENTRIES) return state;
      return { entries: [action.payload, ...state.entries] };
    }
    case 'REMOVE_ENTRY':
      return { entries: state.entries.filter((e) => e.id !== action.payload) };
    case 'CLEAR_HISTORY':
      return { entries: [] };
    default:
      return state;
  }
}

export { MAX_ENTRIES };
