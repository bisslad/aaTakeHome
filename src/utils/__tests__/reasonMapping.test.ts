import { describe, expect, it } from 'vitest';
import { mapReasonToMessage } from '../reasonMapping';

describe('mapReasonToMessage', () => {
  it('maps ILLEGIBLE_DOCUMENT to a plain English message', () => {
    const msg = mapReasonToMessage('ILLEGIBLE_DOCUMENT');
    expect(msg).toContain('unable to read');
  });

  it('maps DATE_MISMATCH to a plain English message', () => {
    const msg = mapReasonToMessage('DATE_MISMATCH');
    expect(msg).toContain('dates');
  });

  it('maps UNSUPPORTED_FORMAT to a plain English message', () => {
    const msg = mapReasonToMessage('UNSUPPORTED_FORMAT');
    expect(msg).toContain('not supported');
  });

  it('returns a fallback for unknown codes', () => {
    const msg = mapReasonToMessage('UNKNOWN_CODE');
    expect(msg).toContain('unknown error');
  });
});
