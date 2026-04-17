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
