import { useCallback, useEffect, useState } from 'react';
import type { DocumentType } from '../types/ocr';

export const JOURNEY_STAGES: DocumentType[] = ['NCB', 'GAP_COVER', 'POLICY_SCHEDULE'];

const JOURNEY_STORAGE_KEY = 'aa-upload-journey';

function loadStageIndex(): number {
  try {
    const raw = sessionStorage.getItem(JOURNEY_STORAGE_KEY);
    if (raw === null) return 0;
    const parsed = JSON.parse(raw);
    if (typeof parsed === 'number' && parsed >= 0 && parsed <= JOURNEY_STAGES.length) {
      return parsed;
    }
  } catch {
    // Corrupted data — start fresh
  }
  return 0;
}

export interface UseUploadJourneyReturn {
  currentStageIndex: number;
  currentDocType: DocumentType | null;
  isJourneyComplete: boolean;
  advanceStage: () => void;
  goBackStage: () => void;
  resetJourney: () => void;
}

export function useUploadJourney(): UseUploadJourneyReturn {
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(loadStageIndex);

  useEffect(() => {
    sessionStorage.setItem(JOURNEY_STORAGE_KEY, JSON.stringify(currentStageIndex));
  }, [currentStageIndex]);

  const isJourneyComplete = currentStageIndex >= JOURNEY_STAGES.length;
  const currentDocType = isJourneyComplete ? null : JOURNEY_STAGES[currentStageIndex];

  const advanceStage = useCallback(() => {
    setCurrentStageIndex((prev) => {
      if (prev >= JOURNEY_STAGES.length) return prev;
      return prev + 1;
    });
  }, []);

  const goBackStage = useCallback(() => {
    setCurrentStageIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const resetJourney = useCallback(() => {
    sessionStorage.removeItem(JOURNEY_STORAGE_KEY);
    setCurrentStageIndex(0);
  }, []);

  return {
    currentStageIndex,
    currentDocType,
    isJourneyComplete,
    advanceStage,
    goBackStage,
    resetJourney,
  };
}
