import type { DocumentType, OcrResult, OcrServiceError, ProgressCallback } from '../types/ocr';

// ---------------------------------------------------------------------------
// Configuration constants — adjust these to tune mock behaviour
// ---------------------------------------------------------------------------

/** Probability (0–1) that a document scan returns a successful "verified" result. */
const SUCCESS_RATE = 0.7;

/** Probability (0–1) that a request simulates a network-level failure. Checked before success/fail. */
const NETWORK_ERROR_RATE = 0.05;

/** Minimum upload-phase delay in milliseconds. */
const UPLOAD_DELAY_MIN_MS = 500;
/** Maximum upload-phase delay in milliseconds. */
const UPLOAD_DELAY_MAX_MS = 1000;

/** Minimum scanning-phase delay (success path) in milliseconds. */
const SCAN_DELAY_SUCCESS_MIN_MS = 1500;
/** Maximum scanning-phase delay (success path) in milliseconds. */
const SCAN_DELAY_SUCCESS_MAX_MS = 2500;

/** Minimum scanning-phase delay (rejection path) in milliseconds. */
const SCAN_DELAY_FAILURE_MIN_MS = 800;
/** Maximum scanning-phase delay (rejection path) in milliseconds. */
const SCAN_DELAY_FAILURE_MAX_MS = 1200;

/** Timeout duration for simulated network errors in milliseconds. */
const NETWORK_TIMEOUT_MS = 5000;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    }, { once: true });
  });
}

function createOcrServiceError(
  message: string,
  code: OcrServiceError['code'],
): OcrServiceError {
  const error = new Error(message) as OcrServiceError;
  error.code = code;
  return error;
}

// ---------------------------------------------------------------------------
// Response builders per document type
// ---------------------------------------------------------------------------

function buildSuccessResult(docType: DocumentType): OcrResult {
  switch (docType) {
    case 'NCB':
      return {
        status: 'verified',
        docType: 'NCB',
        extractedData: { yearsNoClaims: 3 },
      };
    case 'GAP_COVER':
      return {
        status: 'verified',
        docType: 'GAP_COVER',
        extractedData: { gapDays: 14 },
      };
    case 'POLICY_SCHEDULE':
      return {
        status: 'verified',
        docType: 'POLICY_SCHEDULE',
        extractedData: { insurer: 'Mock Co' },
      };
  }
}

function buildRejectionResult(docType: DocumentType): OcrResult {
  switch (docType) {
    case 'NCB':
      return {
        status: 'rejected',
        docType: 'NCB',
        reason: 'ILLEGIBLE_DOCUMENT',
      };
    case 'GAP_COVER':
      return {
        status: 'rejected',
        docType: 'GAP_COVER',
        reason: 'DATE_MISMATCH',
      };
    case 'POLICY_SCHEDULE':
      return {
        status: 'rejected',
        docType: 'POLICY_SCHEDULE',
        reason: 'UNSUPPORTED_FORMAT',
      };
  }
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Submits a document to the mock OCR service for verification.
 *
 * Simulates a two-phase process:
 *   1. Upload phase  — 500–1,000 ms delay
 *   2. Scanning phase — 1,000–2,500 ms (success) or 800–1,200 ms (failure)
 *
 * There is a small chance (~5 %) of a simulated network error which throws
 * an `OcrServiceError` after a 5,000 ms timeout.
 *
 * @param _file   The File object to "upload" (not read — this is a mock).
 * @param docType The category of insurance document being submitted.
 * @returns       A typed `OcrResult` indicating verified or rejected.
 * @throws        `OcrServiceError` on simulated network failure.
 */
export interface SubmitOptions {
  onProgress?: ProgressCallback;
  signal?: AbortSignal;
}

export async function submitDocumentForOcr(
  _file: File,
  docType: DocumentType,
  options: SubmitOptions = {},
): Promise<OcrResult> {
  const { onProgress, signal } = options;

  // --- Phase 0: Check for simulated network error ---
  if (Math.random() < NETWORK_ERROR_RATE) {
    await delay(NETWORK_TIMEOUT_MS, signal);
    throw createOcrServiceError('OCR_SERVICE_UNAVAILABLE', 'OCR_SERVICE_UNAVAILABLE');
  }

  // --- Phase 1: Upload delay ---
  onProgress?.('UPLOAD_START', 0);
  await delay(randomBetween(UPLOAD_DELAY_MIN_MS, UPLOAD_DELAY_MAX_MS), signal);
  onProgress?.('UPLOAD_COMPLETE', 35);

  // --- Phase 2: Scanning / OCR processing ---
  onProgress?.('SCAN_START', 40);
  const isSuccess = Math.random() < SUCCESS_RATE;

  if (isSuccess) {
    await delay(randomBetween(SCAN_DELAY_SUCCESS_MIN_MS, SCAN_DELAY_SUCCESS_MAX_MS), signal);
    onProgress?.('SCAN_COMPLETE', 100);
    return buildSuccessResult(docType);
  }

  await delay(randomBetween(SCAN_DELAY_FAILURE_MIN_MS, SCAN_DELAY_FAILURE_MAX_MS), signal);
  onProgress?.('SCAN_COMPLETE', 100);
  return buildRejectionResult(docType);
}
