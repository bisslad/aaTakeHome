import { useCallback, useState } from 'react';
import type { DocumentType } from '../types/ocr';

export const JOURNEY_STAGES: DocumentType[] = ['NCB', 'GAP_COVER', 'POLICY_SCHEDULE'];

export interface UseUploadJourneyReturn {
  currentStageIndex: number;
  currentDocType: DocumentType | null;
  isJourneyComplete: boolean;
  advanceStage: () => void;
  resetJourney: () => void;
}

export function useUploadJourney(): UseUploadJourneyReturn {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  const isJourneyComplete = currentStageIndex >= JOURNEY_STAGES.length;
  const currentDocType = isJourneyComplete ? null : JOURNEY_STAGES[currentStageIndex];

  const advanceStage = useCallback(() => {
    setCurrentStageIndex((prev) => {
      if (prev >= JOURNEY_STAGES.length) return prev;
      return prev + 1;
    });
  }, []);

  const resetJourney = useCallback(() => {
    setCurrentStageIndex(0);
  }, []);

  return {
    currentStageIndex,
    currentDocType,
    isJourneyComplete,
    advanceStage,
    resetJourney,
  };
}
