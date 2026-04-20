import { describe, expect, it, vi } from 'vitest';
import { submitDocumentForOcr } from '../../services/mockOcrService';
import type { UploadPhase } from '../../types/ocr';

function makeFakeFile(name = 'test.pdf'): File {
  return new File(['data'], name, { type: 'application/pdf' });
}

describe('mockOcrService — progress callbacks', () => {
  it('calls onProgress with expected phases', async () => {
    // Force success path (no network error)
    vi.spyOn(Math, 'random')
      .mockReturnValueOnce(0.99)  // skip network error (> 0.05)
      .mockReturnValueOnce(0.01); // success path (< 0.7)

    const phases: UploadPhase[] = [];
    const percents: number[] = [];

    await submitDocumentForOcr(makeFakeFile(), 'NCB', {
      onProgress: (phase, percent) => {
        phases.push(phase);
        percents.push(percent);
      },
    });

    expect(phases).toEqual([
      'UPLOAD_START',
      'UPLOAD_COMPLETE',
      'SCAN_START',
      'SCAN_COMPLETE',
    ]);
    expect(percents[0]).toBe(0);
    expect(percents[percents.length - 1]).toBe(100);

    vi.restoreAllMocks();
  }, 10000);

  it('supports AbortSignal cancellation', async () => {
    // Force no network error
    vi.spyOn(Math, 'random').mockReturnValue(0.99);

    const controller = new AbortController();

    const promise = submitDocumentForOcr(makeFakeFile(), 'NCB', {
      signal: controller.signal,
    });

    // Abort immediately
    controller.abort();

    await expect(promise).rejects.toThrow('Aborted');

    vi.restoreAllMocks();
  });

  it('is backward compatible with no options', async () => {
    const result = await submitDocumentForOcr(makeFakeFile(), 'GAP_COVER');
    expect(result.docType).toBe('GAP_COVER');
    expect(['verified', 'rejected']).toContain(result.status);
  }, 10000);
});
