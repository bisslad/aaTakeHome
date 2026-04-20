import { useCallback, useEffect, useRef, useState } from 'react';
import { submitDocumentForOcr } from '../services/mockOcrService';
import type { DocumentType, OcrResult, OcrServiceError, ProgressCallback, UploadPhase, UploadState } from '../types/ocr';
import { mapErrorCodeToMessage } from '../utils/reasonMapping';

const SCAN_MESSAGES: Record<UploadPhase, string> = {
  UPLOAD_START: 'Uploading document…',
  UPLOAD_COMPLETE: 'Upload complete',
  SCAN_START: 'Reading document…',
  SCAN_COMPLETE: 'Verifying details…',
};

export interface UploadCompleteEvent {
  docType: DocumentType;
  fileName: string;
  status: 'verified' | 'rejected' | 'error';
  reason?: string;
  extractedData?: Record<string, unknown>;
}

export interface UseDocumentUploadOptions {
  onComplete?: (event: UploadCompleteEvent) => void;
}

export interface UseDocumentUploadReturn {
  uploadState: UploadState;
  file: File | null;
  docType: DocumentType;
  result: OcrResult | null;
  error: string | null;
  scanMessage: string;
  progress: number;
  selectFile: (file: File) => void;
  removeFile: () => void;
  submit: () => void;
  retry: () => void;
  reset: () => void;
  cancel: () => void;
}

export function useDocumentUpload(docType: DocumentType, options: UseDocumentUploadOptions = {}): UseDocumentUploadReturn {
  const [uploadState, setUploadState] = useState<UploadState>('IDLE');
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<OcrResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scanMessage, setScanMessage] = useState<string>('');
  const [progress, setProgress] = useState<number>(0);

  const abortControllerRef = useRef<AbortController | null>(null);
  const onCompleteRef = useRef(options.onComplete);
  useEffect(() => {
    onCompleteRef.current = options.onComplete;
  }, [options.onComplete]);

  const selectFile = useCallback((f: File) => {
    setFile(f);
    setResult(null);
    setError(null);
    setProgress(0);
    setUploadState('SELECTED');
  }, []);

  const cancelInFlight = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
  }, []);

  const removeFile = useCallback(() => {
    cancelInFlight();
    setFile(null);
    setResult(null);
    setError(null);
    setScanMessage('');
    setProgress(0);
    setUploadState('IDLE');
  }, [cancelInFlight]);

  const reset = useCallback(() => {
    cancelInFlight();
    setFile(null);
    setResult(null);
    setError(null);
    setScanMessage('');
    setProgress(0);
    setUploadState('IDLE');
  }, [cancelInFlight]);

  const cancel = useCallback(() => {
    cancelInFlight();
    setScanMessage('');
    setProgress(0);
    setUploadState('SELECTED');
  }, [cancelInFlight]);

  const processSubmission = useCallback(async (submittedFile: File, submittedDocType: DocumentType) => {
    // Abort any previous in-flight request
    cancelInFlight();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setUploadState('UPLOADING');
    setProgress(0);
    setScanMessage('Uploading document…');

    const onProgress: ProgressCallback = (phase, percent) => {
      if (controller.signal.aborted) return;
      setScanMessage(SCAN_MESSAGES[phase]);
      setProgress(percent);
      if (phase === 'SCAN_START') {
        setUploadState('SCANNING');
      }
    };

    try {
      const ocrResult = await submitDocumentForOcr(submittedFile, submittedDocType, {
        onProgress,
        signal: controller.signal,
      });
      if (controller.signal.aborted) return;

      setResult(ocrResult);

      if (ocrResult.status === 'verified') {
        setUploadState('SUCCESS');
        onCompleteRef.current?.({
          docType: submittedDocType,
          fileName: submittedFile.name,
          status: 'verified',
          extractedData: ocrResult.extractedData,
        });
      } else {
        setUploadState('REJECTED');
        onCompleteRef.current?.({
          docType: submittedDocType,
          fileName: submittedFile.name,
          status: 'rejected',
          reason: ocrResult.reason,
        });
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      if (err instanceof DOMException && err.name === 'AbortError') return;

      const code = (err as Partial<OcrServiceError>).code;
      setError(mapErrorCodeToMessage(code));
      setUploadState('ERROR');
      onCompleteRef.current?.({
        docType: submittedDocType,
        fileName: submittedFile.name,
        status: 'error',
        reason: code,
      });
    }
  }, [cancelInFlight]);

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
    progress,
    selectFile,
    removeFile,
    submit,
    retry,
    reset,
    cancel,
  };
}
