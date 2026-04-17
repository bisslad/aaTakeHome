import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import theme from './theme';
import UploadForm from './components/UploadForm';
import StatusPanel from './components/StatusPanel';
import { useDocumentUpload } from './hooks/useDocumentUpload';

export default function App() {
  const upload = useDocumentUpload();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
          py: 4,
        }}
      >
        <Container maxWidth="sm">
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography
              variant="h5"
              component="h1"
              sx={{ color: 'secondary.main' }}
            >
              AA Ireland
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Motor Insurance — Document Upload Portal
            </Typography>
          </Box>

          <Paper sx={{ p: 3 }} elevation={2}>
            <Typography variant="h6" gutterBottom>
              Upload Supporting Document
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Upload one of the following documents to validate your quote
              discount: No Claims Bonus Letter, Gap in Cover Letter, or Policy
              Schedule.
            </Typography>

            <UploadForm upload={upload} />

            <Divider sx={{ my: 3 }} />

            <StatusPanel upload={upload} />
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
