import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import type { UseDocumentUploadReturn } from '../hooks/useDocumentUpload';
import DropZone from './DropZone';
import FilePreview from './FilePreview';
import StatusPanel from './StatusPanel';
import StepCard from './StepCard';

interface UploadFormProps {
  upload: UseDocumentUploadReturn;
  onContinue?: () => void;
  continueLabel?: string;
  disabled?: boolean;
}

export default function UploadForm({ upload, onContinue, continueLabel = 'Continue to next document', disabled = false }: UploadFormProps) {
  const {
    uploadState,
    file,
    selectFile,
    removeFile,
    submit,
    cancel,
  } = upload;

  const isProcessing = uploadState === 'UPLOADING' || uploadState === 'SCANNING';
  const isCompleted =
    uploadState === 'SUCCESS' || uploadState === 'REJECTED' || uploadState === 'ERROR';

  const showStep2 = isProcessing || isCompleted;

  return (
    <Stack spacing={0}>
      <Box sx={{ position: 'relative' }}>
      {/* Step 1: File upload */}
      <StepCard
        visible={!showStep2}
        question="Upload your document"
        subtitle="Drag and drop your file or click to browse"
      >
        {!file ? (
          <DropZone onFileSelected={selectFile} disabled={isProcessing || disabled} />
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
                disabled={!file}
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

      {/* Step 2: Processing / Result */}
      <StepCard
        visible={showStep2}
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

        {/* Continue after successful verification */}
        {uploadState === 'SUCCESS' && onContinue && (
          <Box sx={{ mt: 2 }}>
            <Button
              variant="contained"
              onClick={onContinue}
              endIcon={<ArrowForwardIcon />}
              fullWidth
              size="large"
            >
              {continueLabel}
            </Button>
          </Box>
        )}
      </StepCard>
      </Box>
    </Stack>
  );
}
