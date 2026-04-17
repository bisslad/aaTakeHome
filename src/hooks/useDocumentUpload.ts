import { useCallback, useRef, useState } from 'react';
import { submitDocumentForOcr } from '../services/mockOcrService';
import type { DocumentType, OcrResult, OcrServiceError, UploadState } from '../types/ocr';

const SCAN_MESSAGES = [
  'Uploading document…',
  'Reading document…',
  'Verifying details…',
];

export interface UseDocumentUploadReturn {
  uploadState: UploadState;
  file: File | null;
  docType: DocumentType | null;
  result: OcrResult | null;
  error: string | null;
  scanMessage: string;
  selectFile: (file: File) => void;
  setDocType: (type: DocumentType) => void;
  removeFile: () => void;
  submit: () => void;
  retry: () => void;
  reset: () => void;
}

export function useDocumentUpload(): UseDocumentUploadReturn {
  const [uploadState, setUploadState] = useState<UploadState>('IDLE');
  const [file, setFile] = useState<File | null>(null);
  const [docType, setDocTypeState] = useState<DocumentType | null>(null);
  const [result, setResult] = useState<OcrResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanMessage, setScanMessage] = useState<string>('');

  // Track whether a submission has been cancelled so in-flight work stops.
  const cancelledRef = useRef(false);

  const selectFile = useCallback((f: File) => {
    setFile(f);
    setResult(null);
    setError(null);
    setUploadState('SELECTED');
  }, []);

  const setDocType = useCallback((type: DocumentType) => {
    setDocTypeState(type);
  }, []);

  const removeFile = useCallback(() => {
    cancelledRef.current = true;
    setFile(null);
    setResult(null);
    setError(null);
    setScanMessage('');
    setUploadState('IDLE');
  }, []);

  const reset = useCallback(() => {
    cancelledRef.current = true;
    setFile(null);
    setDocTypeState(null);
    setResult(null);
    setError(null);
    setScanMessage('');
    setUploadState('IDLE');
  }, []);

  const processSubmission = useCallback(async (submittedFile: File, submittedDocType: DocumentType) => {
    cancelledRef.current = false;

    // --- UPLOADING phase ---
    setUploadState('UPLOADING');
    setScanMessage(SCAN_MESSAGES[0]);

    // Small delay so the user sees the "Uploading" state
    await new Promise((r) => setTimeout(r, 400));
    if (cancelledRef.current) return;

    // --- SCANNING phase ---
    setUploadState('SCANNING');
    setScanMessage(SCAN_MESSAGES[1]);

    await new Promise((r) => setTimeout(r, 600));
    if (cancelledRef.current) return;

    setScanMessage(SCAN_MESSAGES[2]);

    try {
      const ocrResult = await submitDocumentForOcr(submittedFile, submittedDocType);
      if (cancelledRef.current) return;

      setResult(ocrResult);

      if (ocrResult.status === 'verified') {
        setUploadState('SUCCESS');
      } else {
        setUploadState('REJECTED');
      }
    } catch (err) {
      if (cancelledRef.current) return;

      const serviceError = err as OcrServiceError;
      setError(serviceError.message || 'Something went wrong. Please try again.');
      setUploadState('ERROR');
    }
  }, []);

  const submit = useCallback(() => {
    if (!file || !docType) return;
    processSubmission(file, docType);
  }, [file, docType, processSubmission]);

  const retry = useCallback(() => {
    if (!file || !docType) return;
    setResult(null);
    setError(null);
    processSubmission(file, docType);
  }, [file, docType, processSubmission]);

  return {
    uploadState,
    file,
    docType,
    result,
    error,
    scanMessage,
    selectFile,
    setDocType,
    removeFile,
    submit,
    retry,
    reset,
  };
}
