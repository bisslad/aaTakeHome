import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { JOURNEY_STAGES, useUploadJourney } from '../useUploadJourney';

const STORAGE_KEY = 'aa-upload-journey';

beforeEach(() => {
  sessionStorage.clear();
});

afterEach(() => {
  sessionStorage.clear();
});

describe('useUploadJourney – initial state', () => {
  it('starts at stage 0 when storage is empty', () => {
    const { result } = renderHook(() => useUploadJourney());
    expect(result.current.currentStageIndex).toBe(0);
  });

  it('restores a valid stored stage index on mount', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(2));
    const { result } = renderHook(() => useUploadJourney());
    expect(result.current.currentStageIndex).toBe(2);
  });

  it('falls back to 0 when stored value is a corrupt string', () => {
    sessionStorage.setItem(STORAGE_KEY, 'not-json{{{');
    const { result } = renderHook(() => useUploadJourney());
    expect(result.current.currentStageIndex).toBe(0);
  });

  it('falls back to 0 when stored value is out of range', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(99));
    const { result } = renderHook(() => useUploadJourney());
    expect(result.current.currentStageIndex).toBe(0);
  });

  it('falls back to 0 when stored value is a negative number', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(-1));
    const { result } = renderHook(() => useUploadJourney());
    expect(result.current.currentStageIndex).toBe(0);
  });

  it('accepts the boundary value equal to JOURNEY_STAGES.length (complete state)', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(JOURNEY_STAGES.length));
    const { result } = renderHook(() => useUploadJourney());
    expect(result.current.currentStageIndex).toBe(JOURNEY_STAGES.length);
    expect(result.current.isJourneyComplete).toBe(true);
  });
});

describe('useUploadJourney – advanceStage', () => {
  it('increments currentStageIndex', () => {
    const { result } = renderHook(() => useUploadJourney());
    act(() => result.current.advanceStage());
    expect(result.current.currentStageIndex).toBe(1);
  });

  it('writes the updated index to sessionStorage', () => {
    const { result } = renderHook(() => useUploadJourney());
    act(() => result.current.advanceStage());
    expect(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')).toBe(1);
  });

  it('does not advance past JOURNEY_STAGES.length', () => {
    const { result } = renderHook(() => useUploadJourney());
    Array.from({ length: JOURNEY_STAGES.length + 5 }).forEach(() => {
      act(() => result.current.advanceStage());
    });
    expect(result.current.currentStageIndex).toBe(JOURNEY_STAGES.length);
  });
});

describe('useUploadJourney – resetJourney', () => {
  it('resets currentStageIndex to 0', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(2));
    const { result } = renderHook(() => useUploadJourney());
    act(() => result.current.resetJourney());
    expect(result.current.currentStageIndex).toBe(0);
  });

  it('resets the sessionStorage key to 0 on reset', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(2));
    const { result } = renderHook(() => useUploadJourney());
    act(() => result.current.resetJourney());
    // removeItem runs first, then the sync useEffect writes "0" back —
    // a subsequent mount will correctly start at 0.
    expect(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')).toBe(0);
  });
});

describe('useUploadJourney – derived state', () => {
  it('returns the correct currentDocType for the active stage', () => {
    const { result } = renderHook(() => useUploadJourney());
    expect(result.current.currentDocType).toBe(JOURNEY_STAGES[0]);
    act(() => result.current.advanceStage());
    expect(result.current.currentDocType).toBe(JOURNEY_STAGES[1]);
  });

  it('sets isJourneyComplete when all stages are done', () => {
    const { result } = renderHook(() => useUploadJourney());
    Array.from({ length: JOURNEY_STAGES.length }).forEach(() => {
      act(() => result.current.advanceStage());
    });
    expect(result.current.isJourneyComplete).toBe(true);
    expect(result.current.currentDocType).toBeNull();
  });
});

describe('useUploadJourney – goBackStage', () => {
  it('decrements currentStageIndex by 1', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(2));
    const { result } = renderHook(() => useUploadJourney());
    act(() => result.current.goBackStage());
    expect(result.current.currentStageIndex).toBe(1);
  });

  it('does not go below 0 (lower bound)', () => {
    const { result } = renderHook(() => useUploadJourney());
    act(() => result.current.goBackStage());
    expect(result.current.currentStageIndex).toBe(0);
  });

  it('writes the decremented index to sessionStorage', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(2));
    const { result } = renderHook(() => useUploadJourney());
    act(() => result.current.goBackStage());
    expect(JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? 'null')).toBe(1);
  });

  it('updates currentDocType to the previous stage', () => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(2));
    const { result } = renderHook(() => useUploadJourney());
    act(() => result.current.goBackStage());
    expect(result.current.currentDocType).toBe(JOURNEY_STAGES[1]);
  });
});
