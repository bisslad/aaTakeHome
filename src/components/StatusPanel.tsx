import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DescriptionIcon from '@mui/icons-material/Description';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import Fade from '@mui/material/Fade';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { UseDocumentUploadReturn } from '../hooks/useDocumentUpload';
import RejectionCard from './RejectionCard';
import SuccessCard from './SuccessCard';

interface StatusPanelProps {
  upload: UseDocumentUploadReturn;
}

export default function StatusPanel({ upload }: StatusPanelProps) {
  const { uploadState, result, error, scanMessage, progress, retry } = upload;

  return (
    <Box
      sx={{
        minHeight: 100,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      {/* IDLE */}
      <Fade in={uploadState === 'IDLE'} unmountOnExit>
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <CloudUploadIcon sx={{ fontSize: 52, color: 'grey.300', mb: 1.5 }} />
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Upload your document to begin
          </Typography>
        </Box>
      </Fade>

      {/* SELECTED */}
      <Fade in={uploadState === 'SELECTED'} unmountOnExit>
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <DescriptionIcon sx={{ fontSize: 48, color: 'primary.main', mb: 1.5 }} />
          <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 500 }}>
            Ready to submit — review your file
          </Typography>
        </Box>
      </Fade>

      {/* UPLOADING */}
      <Fade in={uploadState === 'UPLOADING'} unmountOnExit>
        <Box sx={{ py: 4 }}>
          <Typography variant="body1" sx={{ mb: 2, fontWeight: 500 }}>
            {scanMessage || 'Uploading your document…'}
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
        </Box>
      </Fade>

      {/* SCANNING */}
      <Fade in={uploadState === 'SCANNING'} unmountOnExit>
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <CircularProgress
            variant="determinate"
            value={progress}
            size={52}
            thickness={3}
            sx={{ color: 'primary.main', mb: 2 }}
          />
          <Typography variant="body1" sx={{ fontWeight: 500 }}>
            {scanMessage || 'Scanning document…'}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            {progress}% complete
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
