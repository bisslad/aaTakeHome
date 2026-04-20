import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import type { UseDocumentUploadReturn } from '../hooks/useDocumentUpload';
import DocumentTypeSelector from './DocumentTypeSelector';
import DropZone from './DropZone';
import FilePreview from './FilePreview';
import StatusPanel from './StatusPanel';
import StepCard from './StepCard';

interface UploadFormProps {
  upload: UseDocumentUploadReturn;
  isAtLimit?: boolean;
}

export default function UploadForm({ upload, isAtLimit = false }: UploadFormProps) {
  const {
    uploadState,
    file,
    docType,
    selectFile,
    setDocType,
    removeFile,
    submit,
    reset,
    cancel,
  } = upload;

  const isProcessing = uploadState === 'UPLOADING' || uploadState === 'SCANNING';
  const isCompleted =
    uploadState === 'SUCCESS' || uploadState === 'REJECTED' || uploadState === 'ERROR';

  // Step 1 is always visible
  const showStep2 = docType !== null;
  // Step 3 (status) shown during processing or after completion
  const showStep3 = isProcessing || isCompleted;

  return (
    <Stack spacing={0}>
      {/* Step 1: Document type */}
      <StepCard
        visible
        question="What type of document are you uploading?"
        subtitle="Select the document category that matches your upload"
      >
        <DocumentTypeSelector
          value={docType}
          onChange={setDocType}
          disabled={isProcessing || isAtLimit}
        />
      </StepCard>

      {/* Step 2: File upload */}
      <StepCard
        visible={showStep2 && !showStep3}
        question="Upload your document"
        subtitle="Drag and drop your file or click to browse"
      >
        {!file ? (
          <DropZone onFileSelected={selectFile} disabled={isProcessing || isAtLimit} />
        ) : (
          <Stack spacing={2.5}>
            <FilePreview
              file={file}
              onRemove={removeFile}
              disabled={isProcessing}
            />
            {uploadState === 'SELECTED' && (
              <Button
                variant="contained"
                onClick={submit}
                disabled={!file || !docType}
                endIcon={<ArrowForwardIcon />}
                fullWidth
                size="large"
              >
                Submit Document
              </Button>
            )}
          </Stack>
        )}
      </StepCard>

      {/* Step 3: Processing / Result */}
      <StepCard
        visible={showStep3}
        question={
          isProcessing
            ? 'Verifying your document…'
            : uploadState === 'SUCCESS'
              ? 'Verification complete'
              : uploadState === 'REJECTED'
                ? 'Verification result'
                : 'Something went wrong'
        }
      >
        <StatusPanel upload={upload} />

        {/* Cancel during processing */}
        {isProcessing && (
          <Box sx={{ mt: 2 }}>
            <Button
              variant="outlined"
              onClick={cancel}
              fullWidth
              sx={{
                borderColor: 'grey.300',
                color: 'text.secondary',
                '&:hover': { borderColor: 'grey.400', bgcolor: 'grey.50' },
              }}
            >
              Cancel
            </Button>
          </Box>
        )}

        {/* Upload another after completion */}
        {isCompleted && !isAtLimit && (
          <Box sx={{ mt: 2 }}>
            <Button
              variant="contained"
              onClick={reset}
              endIcon={<ArrowForwardIcon />}
              fullWidth
              size="large"
            >
              Upload Another Document
            </Button>
          </Box>
        )}
      </StepCard>
    </Stack>
  );
}
