import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { DocumentType, OcrServiceError } from '../../types/ocr';
import { submitDocumentForOcr } from '../mockOcrService';

function createMockFile(name = 'test.pdf', size = 1024): File {
  const blob = new Blob(['x'.repeat(size)], { type: 'application/pdf' });
  return new File([blob], name, { type: 'application/pdf' });
}

describe('mockOcrService', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns a verified result for NCB on success', async () => {
    // Force success path: network error check fails (> 0.05), success check passes (< 0.7)
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.99) // skip network error
      .mockReturnValue(0.3);     // success path

    const result = await submitDocumentForOcr(createMockFile(), 'NCB');
    expect(result.status).toBe('verified');
    expect(result.docType).toBe('NCB');
    expect(result.extractedData).toEqual({ yearsNoClaims: 3 });
  });

  it('returns a verified result for GAP_COVER on success', async () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.99)
      .mockReturnValue(0.3);

    const result = await submitDocumentForOcr(createMockFile(), 'GAP_COVER');
    expect(result.status).toBe('verified');
    expect(result.docType).toBe('GAP_COVER');
    expect(result.extractedData).toEqual({ gapDays: 14 });
  });

  it('returns a verified result for POLICY_SCHEDULE on success', async () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.99)
      .mockReturnValue(0.3);

    const result = await submitDocumentForOcr(createMockFile(), 'POLICY_SCHEDULE');
    expect(result.status).toBe('verified');
    expect(result.docType).toBe('POLICY_SCHEDULE');
    expect(result.extractedData).toEqual({ insurer: 'Mock Co' });
  });

  it('returns a rejected result with ILLEGIBLE_DOCUMENT for NCB', async () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.99) // skip network error
      .mockReturnValue(0.95);    // failure path (>= 0.7)

    const result = await submitDocumentForOcr(createMockFile(), 'NCB');
    expect(result.status).toBe('rejected');
    expect(result.reason).toBe('ILLEGIBLE_DOCUMENT');
  });

  it('returns a rejected result with DATE_MISMATCH for GAP_COVER', async () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.99)
      .mockReturnValue(0.95);

    const result = await submitDocumentForOcr(createMockFile(), 'GAP_COVER');
    expect(result.status).toBe('rejected');
    expect(result.reason).toBe('DATE_MISMATCH');
  });

  it('returns a rejected result with UNSUPPORTED_FORMAT for POLICY_SCHEDULE', async () => {
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.99)
      .mockReturnValue(0.95);

    const result = await submitDocumentForOcr(createMockFile(), 'POLICY_SCHEDULE');
    expect(result.status).toBe('rejected');
    expect(result.reason).toBe('UNSUPPORTED_FORMAT');
  });

  it('throws OcrServiceError on simulated network failure', async () => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0.01); // triggers network error (< 0.05)

    const promise = submitDocumentForOcr(createMockFile(), 'NCB');

    // Catch the rejection immediately to avoid unhandled rejection warnings
    const resultPromise = promise.then(
      () => {
        throw new Error('Should have thrown');
      },
      (err) => err as OcrServiceError,
    );

    await vi.advanceTimersByTimeAsync(6000);
    const serviceError = await resultPromise;

    expect(serviceError.message).toBe('OCR_SERVICE_UNAVAILABLE');
    expect(serviceError.code).toBe('OCR_SERVICE_UNAVAILABLE');

    vi.useRealTimers();
  });

  it('accepts all valid document types', async () => {
    const types: DocumentType[] = ['NCB', 'GAP_COVER', 'POLICY_SCHEDULE'];

    for (const docType of types) {
      vi.spyOn(Math, 'random')
        .mockReturnValueOnce(0.99) // skip network error
        .mockReturnValue(0.3);     // success path

      const result = await submitDocumentForOcr(createMockFile(), docType);
      expect(result.docType).toBe(docType);

      vi.restoreAllMocks();
    }
  }, 15000);
});
