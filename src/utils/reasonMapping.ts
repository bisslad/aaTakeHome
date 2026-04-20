const REASON_MAP: Record<string, string> = {
  ILLEGIBLE_DOCUMENT:
    'We were unable to read this document clearly. Please upload a clearer scan.',
  DATE_MISMATCH:
    'The dates in this document don\u2019t match our records. Please check and re-upload.',
  UNSUPPORTED_FORMAT:
    'This document format is not supported. Please upload a PDF, JPG, or PNG.',
};

export function mapReasonToMessage(code: string): string {
  return REASON_MAP[code] ?? 'An unknown error occurred. Please try again.';
}
const ERROR_CODE_MAP: Record<string, string> = {
  OCR_SERVICE_UNAVAILABLE:
    'Our verification service is temporarily unavailable. Please try again.',
  TIMEOUT:
    'The request timed out. Please check your connection and try again.',
  INVALID_FILE:
    'This file could not be processed. Please try a different file.',
};

export function mapErrorCodeToMessage(code: string | undefined): string {
  if (!code) return 'Something went wrong. Please try again.';
  return ERROR_CODE_MAP[code] ?? 'Something went wrong. Please try again.';
}