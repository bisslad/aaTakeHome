import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DescriptionIcon from '@mui/icons-material/Description';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Fade from '@mui/material/Fade';
import LinearProgress from '@mui/material/LinearProgress';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { UseDocumentUploadReturn } from '../hooks/useDocumentUpload';
import RejectionCard from './RejectionCard';
import SuccessCard from './SuccessCard';

interface StatusPanelProps {
  upload: UseDocumentUploadReturn;
}

export default function StatusPanel({ upload }: Readonly<StatusPanelProps>) {
  const { uploadState, result, error, scanMessage, progress, retry } = upload;

  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        position: 'relative',
        minHeight: 220,
      }}
    >
      {/* IDLE */}
      <Fade in={uploadState === 'IDLE'}>
        <Box aria-hidden={uploadState !== 'IDLE'} sx={{ textAlign: 'center', py: 4, ...(uploadState !== 'IDLE' && { position: 'absolute', top: 0, left: 0, width: '100%', visibility: 'hidden', pointerEvents: 'none' }) }}>
          <CloudUploadIcon sx={{ fontSize: 52, color: 'grey.300', mb: 1.5 }} />
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Upload your document to begin
          </Typography>
        </Box>
      </Fade>

      {/* SELECTED */}
      <Fade in={uploadState === 'SELECTED'}>
        <Box aria-hidden={uploadState !== 'SELECTED'} sx={{ textAlign: 'center', py: 4, ...(uploadState !== 'SELECTED' && { position: 'absolute', top: 0, left: 0, width: '100%', visibility: 'hidden', pointerEvents: 'none' }) }}>
          <DescriptionIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1.5 }} />
          <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 500 }}>
            Ready to submit — review your file
          </Typography>
        </Box>
      </Fade>

      {/* PROCESSING (upload + scan) */}
      <Fade in={uploadState === 'UPLOADING' || uploadState === 'SCANNING'}>
        <Box aria-hidden={uploadState !== 'UPLOADING' && uploadState !== 'SCANNING'} sx={{ py: 4, ...(uploadState !== 'UPLOADING' && uploadState !== 'SCANNING' && { position: 'absolute', top: 0, left: 0, width: '100%', visibility: 'hidden', pointerEvents: 'none' }) }}>
          <Typography variant="body1" sx={{ mb: 2, fontWeight: 500 }}>
            {scanMessage || 'Processing your document…'}
          </Typography>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              '& .MuiLinearProgress-bar': { bgcolor: 'primary.main' },
            }}
          />
          <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5, display: 'block' }}>
            {progress}% complete
          </Typography>
          {uploadState === 'SCANNING' && (
            <Box sx={{ mt: 2 }}>
              <Skeleton variant="rectangular" height={24} sx={{ mb: 1 }} />
              <Skeleton variant="rectangular" height={24} width="75%" sx={{ mb: 1 }} />
              <Skeleton variant="rectangular" height={24} width="50%" />
            </Box>
          )}
        </Box>
      </Fade>

      {/* SUCCESS */}
      <Fade in={uploadState === 'SUCCESS'}>
        <Box aria-hidden={uploadState !== 'SUCCESS'} sx={{ py: 2, ...(uploadState !== 'SUCCESS' && { position: 'absolute', top: 0, left: 0, width: '100%', visibility: 'hidden', pointerEvents: 'none' }) }}>
          {result && <SuccessCard result={result} />}
        </Box>
      </Fade>

      {/* REJECTED */}
      <Fade in={uploadState === 'REJECTED'}>
        <Box aria-hidden={uploadState !== 'REJECTED'} sx={{ py: 2, ...(uploadState !== 'REJECTED' && { position: 'absolute', top: 0, left: 0, width: '100%', visibility: 'hidden', pointerEvents: 'none' }) }}>
          {result?.reason && <RejectionCard reason={result.reason} />}
          <Box sx={{ ml: 5.5, mt: 2 }}>
            <Button
              variant="contained"
              size="small"
              onClick={retry}
              sx={{ borderRadius: 0 }}
            >
              Try Again
            </Button>
          </Box>
        </Box>
      </Fade>

      {/* ERROR */}
      <Fade in={uploadState === 'ERROR'}>
        <Box aria-hidden={uploadState !== 'ERROR'} sx={{ py: 2, ...(uploadState !== 'ERROR' && { position: 'absolute', top: 0, left: 0, width: '100%', visibility: 'hidden', pointerEvents: 'none' }) }}>
          <Card
            elevation={0}
            sx={{
              border: '1px solid',
              borderColor: 'error.main',
              borderLeft: '4px solid',
              borderLeftColor: 'error.main',
              bgcolor: 'error.light',
            }}
          >
            <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1.5 }}>
                <ErrorOutlineIcon color="error" sx={{ fontSize: 28 }} />
                <Typography variant="h6" sx={{ color: 'error.main' }}>
                  Something went wrong
                </Typography>
              </Stack>
              <Typography variant="body2" sx={{ color: 'text.secondary', ml: 5.5, mb: 2 }}>
                {error || 'Please try again.'}
              </Typography>
              <Box sx={{ ml: 5.5 }}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={retry}
                  sx={{ borderRadius: 0 }}
                >
                  Retry
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Fade>
    </Box>
  );
}
