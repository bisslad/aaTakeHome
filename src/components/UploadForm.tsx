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

export default function UploadForm({ upload, onContinue, continueLabel = 'Continue to next document', disabled = false }: Readonly<UploadFormProps>) {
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

  const showStep1 = !isProcessing && !isCompleted;

  function getStep2Heading(): string {
    if (isProcessing) return 'Verifying your document…';
    if (uploadState === 'SUCCESS') return 'Verification complete';
    if (uploadState === 'REJECTED') return 'Verification result';
    return 'Something went wrong';
  }

  return (
    <Stack spacing={0}>
      <Box sx={{ position: 'relative' }}>
        {/* Step 1: File upload */}
        <StepCard
          visible={showStep1}
          question="Upload your document"
          subtitle="Drag and drop your file or click to browse"
        >
          {file ? (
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
          ) : (
            <DropZone onFileSelected={selectFile} disabled={isProcessing || disabled} />
          )}
        </StepCard>

        {/* Step 2: Processing / Result */}
        <StepCard
          visible={!showStep1}
          question={getStep2Heading()}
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
