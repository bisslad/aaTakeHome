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
