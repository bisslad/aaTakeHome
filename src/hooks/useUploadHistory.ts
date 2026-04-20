import { useEffect, useReducer } from 'react';
import type { DocumentType, HistoryEntry } from '../types/ocr';
import {
  type HistoryState,
  initialHistoryState,
  MAX_ENTRIES,
  uploadHistoryReducer,
} from './uploadHistoryReducer';

const STORAGE_KEY = 'aa-upload-history';

function loadFromSession(): HistoryState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return initialHistoryState;
    const parsed = JSON.parse(raw) as HistoryState;
    if (Array.isArray(parsed.entries)) return parsed;
  } catch {
    // Corrupted data — start fresh
  }
  return initialHistoryState;
}

export interface UseUploadHistoryReturn {
  entries: HistoryEntry[];
  addEntry: (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => void;
  removeEntry: (id: string) => void;
  clearHistory: () => void;
  isAtLimit: boolean;
}

export function useUploadHistory(): UseUploadHistoryReturn {
  const [state, dispatch] = useReducer(uploadHistoryReducer, undefined, loadFromSession);

  // Sync to sessionStorage whenever state changes
  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addEntry = (partial: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    const entry: HistoryEntry = {
      ...partial,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    dispatch({ type: 'ADD_ENTRY', payload: entry });
  };

  const removeEntry = (id: string) => {
    dispatch({ type: 'REMOVE_ENTRY', payload: id });
  };

  const clearHistory = () => {
    dispatch({ type: 'CLEAR_HISTORY' });
  };

  return {
    entries: state.entries,
    addEntry,
    removeEntry,
    clearHistory,
    isAtLimit: state.entries.length >= MAX_ENTRIES,
  };
}

export { MAX_ENTRIES };
export type { DocumentType };
