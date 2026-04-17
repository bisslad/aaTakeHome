import { describe, expect, it } from 'vitest';
import { formatFileSize, validateFile } from '../fileValidation';

function createMockFile(name: string, size: number, type: string): File {
  const blob = new Blob(['x'.repeat(size)], { type });
  return new File([blob], name, { type });
}

describe('validateFile', () => {
  it('accepts a valid PDF file', () => {
    const file = createMockFile('doc.pdf', 1024, 'application/pdf');
    expect(validateFile(file)).toEqual({ valid: true });
  });

  it('accepts a valid JPG file', () => {
    const file = createMockFile('photo.jpg', 1024, 'image/jpeg');
    expect(validateFile(file)).toEqual({ valid: true });
  });

  it('accepts a valid PNG file', () => {
    const file = createMockFile('scan.png', 1024, 'image/png');
    expect(validateFile(file)).toEqual({ valid: true });
  });

  it('rejects an invalid file type', () => {
    const file = createMockFile('doc.docx', 1024, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    const result = validateFile(file);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('Invalid file type');
  });

  it('rejects a file exceeding 10 MB', () => {
    const file = createMockFile('big.pdf', 11 * 1024 * 1024, 'application/pdf');
    const result = validateFile(file);
    expect(result.valid).toBe(false);
    expect(result.error).toContain('too large');
  });

  it('accepts a file exactly at the 10 MB limit', () => {
    const file = createMockFile('exact.pdf', 10 * 1024 * 1024, 'application/pdf');
    expect(validateFile(file)).toEqual({ valid: true });
  });
});

describe('formatFileSize', () => {
  it('formats bytes', () => {
    expect(formatFileSize(500)).toBe('500 B');
  });

  it('formats kilobytes', () => {
    expect(formatFileSize(2048)).toBe('2.0 KB');
  });

  it('formats megabytes', () => {
    expect(formatFileSize(5 * 1024 * 1024)).toBe('5.0 MB');
  });
});
