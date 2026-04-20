import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Footer from './components/Footer';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import UploadForm from './components/UploadForm';
import UploadHistory from './components/UploadHistory';
import { useDocumentUpload } from './hooks/useDocumentUpload';
import { useUploadHistory } from './hooks/useUploadHistory';
import theme from './theme';

function getStep(uploadState: string, docType: unknown, file: unknown): number {
  if (
    uploadState === 'UPLOADING' ||
    uploadState === 'SCANNING' ||
    uploadState === 'SUCCESS' ||
    uploadState === 'REJECTED' ||
    uploadState === 'ERROR'
  )
    return 3;
  if (file) return 2;
  if (docType) return 2;
  return 1;
}

export default function App() {
  const history = useUploadHistory();
  const upload = useDocumentUpload({
    onComplete: (event) => history.addEntry(event),
  });
  const currentStep = getStep(upload.uploadState, upload.docType, upload.file);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Header />

        <Container maxWidth="sm" sx={{ flex: 1, py: { xs: 3, sm: 4 } }}>
          {/* Progress */}
          <ProgressBar currentStep={currentStep} totalSteps={3} />

          {/* Page heading */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" sx={{ color: 'text.primary', mb: 0.5 }}>
              Document Upload
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Upload supporting documents to validate your quote discount
            </Typography>
          </Box>

          {/* Step-based upload flow */}
          <UploadForm upload={upload} isAtLimit={history.isAtLimit} />

          {/* Session upload history */}
          <UploadHistory entries={history.entries} isAtLimit={history.isAtLimit} />
        </Container>

        <Footer />
      </Box>
    </ThemeProvider>
  );
}
