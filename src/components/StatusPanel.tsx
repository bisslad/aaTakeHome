import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DescriptionIcon from '@mui/icons-material/Description';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Fade from '@mui/material/Fade';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import type { UseDocumentUploadReturn } from '../hooks/useDocumentUpload';
import RejectionCard from './RejectionCard';
import SuccessCard from './SuccessCard';

interface StatusPanelProps {
  upload: UseDocumentUploadReturn;
}

export default function StatusPanel({ upload }: StatusPanelProps) {
  const { uploadState, result, error, scanMessage, retry } = upload;

  return (
    <Box
      sx={{
        minHeight: 120,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* IDLE */}
      <Fade in={uploadState === 'IDLE'} unmountOnExit>
        <Box sx={{ textAlign: 'center', py: 3 }}>
          <CloudUploadIcon sx={{ fontSize: 56, color: 'grey.400', mb: 1 }} />
          <Typography variant="body1" color="text.secondary">
            Upload your document to begin
          </Typography>
        </Box>
      </Fade>

      {/* SELECTED */}
      <Fade in={uploadState === 'SELECTED'} unmountOnExit>
        <Box sx={{ textAlign: 'center', py: 3 }}>
          <DescriptionIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
          <Typography variant="body1" color="text.secondary">
            Ready to submit — review your file
          </Typography>
        </Box>
      </Fade>

      {/* UPLOADING */}
      <Fade in={uploadState === 'UPLOADING'} unmountOnExit>
        <Box sx={{ py: 3 }}>
          <Typography variant="body1" gutterBottom>
            {scanMessage || 'Uploading your document…'}
          </Typography>
          <LinearProgress />
        </Box>
      </Fade>

      {/* SCANNING */}
      <Fade in={uploadState === 'SCANNING'} unmountOnExit>
        <Box sx={{ textAlign: 'center', py: 3 }}>
          <CircularProgress size={48} sx={{ mb: 1.5 }} />
          <Typography variant="body1">
            {scanMessage || 'Scanning document…'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Verifying content…
          </Typography>
        </Box>
      </Fade>

      {/* SUCCESS */}
      <Fade in={uploadState === 'SUCCESS'} unmountOnExit>
        <Box sx={{ py: 2 }}>
          {result && <SuccessCard result={result} />}
        </Box>
      </Fade>

      {/* REJECTED */}
      <Fade in={uploadState === 'REJECTED'} unmountOnExit>
        <Box sx={{ py: 2 }}>
          {result?.reason && <RejectionCard reason={result.reason} />}
        </Box>
      </Fade>

      {/* ERROR */}
      <Fade in={uploadState === 'ERROR'} unmountOnExit>
        <Box sx={{ py: 2 }}>
          <Alert
            severity="error"
            action={
              <Button color="inherit" size="small" onClick={retry}>
                Retry
              </Button>
            }
          >
            {error || 'Something went wrong. Please try again.'}
          </Alert>
        </Box>
      </Fade>
    </Box>
  );
}
