import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import SendIcon from '@mui/icons-material/Send';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { ThemeProvider } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import Footer from './components/Footer';
import Header from './components/Header';
import JourneyStepper from './components/JourneyStepper';
import UploadForm from './components/UploadForm';
import UploadHistory from './components/UploadHistory';
import { useDocumentUpload } from './hooks/useDocumentUpload';
import { useUploadHistory } from './hooks/useUploadHistory';
import { JOURNEY_STAGES, useUploadJourney } from './hooks/useUploadJourney';
import theme from './theme';
import { getDocTypeLabel } from './utils/docTypeLabels';

export default function App() {
  const history = useUploadHistory();
  const journey = useUploadJourney();

  const activeDocType = journey.currentDocType ?? 'NCB';

  const upload = useDocumentUpload(activeDocType, {
    onComplete: (event) => history.addEntry(event),
  });

  const completedSteps = JOURNEY_STAGES.map((_, i) => journey.currentStageIndex > i);

  const handleContinue = () => {
    if (upload.uploadState !== 'SUCCESS') return;
    upload.reset();
    journey.advanceStage();
  };

  const handleGoBack = () => {
    upload.reset();
    journey.goBackStage();
  };

  const handleStartOver = () => {
    upload.reset();
    history.clearHistory();
    journey.resetJourney();
  };

  const verifiedEntries = JOURNEY_STAGES.map((stage) =>
    history.entries.find((e) => e.docType === stage && e.status === 'verified'),
  );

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
          {/* Journey stepper */}
          <JourneyStepper
            currentStep={journey.currentStageIndex}
            completedSteps={completedSteps}
          />

          {journey.isJourneyComplete ? (
            /* Completion screen */
            <Box>
              <Alert severity="success" sx={{ mb: 3 }}>
                All documents have been successfully verified. Your quote discount has been applied.
              </Alert>
              <Typography variant="h5" sx={{ mb: 2, color: 'text.primary' }}>
                Verified documents
              </Typography>
              <List disablePadding>
                {verifiedEntries.map((entry, i) =>
                  entry ? (
                    <ListItem key={JOURNEY_STAGES[i]} disableGutters sx={{ py: 0.5 }}>
                      <ListItemText
                        primary={getDocTypeLabel(JOURNEY_STAGES[i])}
                        secondary={entry.fileName}
                        slotProps={{ primary: { style: { fontWeight: 600 } } }}
                      />
                    </ListItem>
                  ) : null,
                )}
              </List>
              <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleStartOver}
                  startIcon={<RestartAltIcon />}
                  size="large"
                  fullWidth
                >
                  Start Over
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  startIcon={<SendIcon />}
                  size="large"
                  fullWidth
                >
                  Submit
                </Button>
              </Box>
            </Box>
          ) : (
            /* Active upload stage */
            <Box>
              <Box sx={{ mb: 3 }}>
                <Typography variant="h4" component="h1" sx={{ color: 'text.primary', mb: 0.5 }}>
                  {getDocTypeLabel(activeDocType)}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Upload supporting documents to validate your quote discount
                </Typography>
              </Box>

              <UploadForm
                upload={upload}
                onContinue={handleContinue}
                disabled={history.isAtLimit}
                continueLabel={
                  journey.currentStageIndex < JOURNEY_STAGES.length - 1
                    ? 'Continue to next document'
                    : 'Complete upload'
                }
              />

              {journey.currentStageIndex > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    startIcon={<ArrowBackIcon />}
                    onClick={handleGoBack}
                    disabled={
                      upload.uploadState === 'UPLOADING' ||
                      upload.uploadState === 'SCANNING'
                    }
                    fullWidth
                  >
                    Go Back
                  </Button>
                </Box>
              )}
            </Box>
          )}

          {/* Unified upload history */}
          <UploadHistory
            entries={history.entries}
            isAtLimit={history.isAtLimit}
            onRemove={history.removeEntry}
          />
        </Container>

        <Footer />
      </Box>
    </ThemeProvider>
  );
}
