import type { DocumentType } from '../types/ocr';

const DOC_TYPE_LABELS: Record<DocumentType, string> = {
  NCB: 'No Claims Bonus Letter',
  GAP_COVER: 'Gap in Cover Letter',
  POLICY_SCHEDULE: 'Policy Schedule',
};

export function getDocTypeLabel(docType: DocumentType): string {
  return DOC_TYPE_LABELS[docType];
}
