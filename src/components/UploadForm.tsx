import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import type { UseDocumentUploadReturn } from '../hooks/useDocumentUpload';
import DocumentTypeSelector from './DocumentTypeSelector';
import DropZone from './DropZone';
import FilePreview from './FilePreview';

interface UploadFormProps {
  upload: UseDocumentUploadReturn;
}

export default function UploadForm({ upload }: UploadFormProps) {
  const {
    uploadState,
    file,
    docType,
    selectFile,
    setDocType,
    removeFile,
    submit,
    reset,
  } = upload;

  const isProcessing = uploadState === 'UPLOADING' || uploadState === 'SCANNING';
  const isCompleted =
    uploadState === 'SUCCESS' || uploadState === 'REJECTED' || uploadState === 'ERROR';

  return (
    <Stack spacing={3}>
      {/* Document type selector */}
      <DocumentTypeSelector
        value={docType}
        onChange={setDocType}
        disabled={isProcessing}
      />

      {/* Drop zone — shown when no file selected or in idle state */}
      {uploadState === 'IDLE' || (!file && !isProcessing) ? (
        <DropZone onFileSelected={selectFile} disabled={isProcessing} />
      ) : null}

      {/* File preview — shown when a file is selected */}
      {file && (
        <FilePreview
          file={file}
          onRemove={removeFile}
          disabled={isProcessing}
        />
      )}

      {/* Action buttons */}
      <Box sx={{ display: 'flex', gap: 2 }}>
        {/* Submit */}
        {(uploadState === 'SELECTED') && (
          <Button
            variant="contained"
            onClick={submit}
            disabled={!file || !docType}
            fullWidth
          >
            Submit Document
          </Button>
        )}

        {/* Cancel during processing */}
        {isProcessing && (
          <Button variant="outlined" color="warning" onClick={removeFile} fullWidth>
            Cancel
          </Button>
        )}

        {/* Upload another after completion */}
        {isCompleted && (
          <Button variant="contained" onClick={reset} fullWidth>
            Upload Another Document
          </Button>
        )}
      </Box>
    </Stack>
  );
}
