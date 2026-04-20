export type DocumentType = 'NCB' | 'GAP_COVER' | 'POLICY_SCHEDULE';

export type OcrStatus = 'verified' | 'rejected';

export interface OcrResult {
  status: OcrStatus;
  docType: DocumentType;
  reason?: string;
  extractedData?: Record<string, unknown>;
}

export interface OcrServiceError extends Error {
  code: 'OCR_SERVICE_UNAVAILABLE' | 'TIMEOUT' | 'INVALID_FILE';
}

export type UploadState =
  | 'IDLE'
  | 'SELECTED'
  | 'UPLOADING'
  | 'SCANNING'
  | 'SUCCESS'
  | 'REJECTED'
  | 'ERROR';

// --- Task 5: Upload History ---

export interface HistoryEntry {
  id: string;
  docType: DocumentType;
  fileName: string;
  status: 'verified' | 'rejected' | 'error';
  reason?: string;
  extractedData?: Record<string, unknown>;
  timestamp: number;
}

// --- Task 6: Progress Callbacks ---

export type UploadPhase =
  | 'UPLOAD_START'
  | 'UPLOAD_COMPLETE'
  | 'SCAN_START'
  | 'SCAN_COMPLETE';

export type ProgressCallback = (phase: UploadPhase, percent: number) => void;
