import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FFB800', // AA Ireland yellow
      contrastText: '#1A1A2E',
    },
    secondary: {
      main: '#1A1A2E', // AA Ireland dark navy
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F5F5F5',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 8,
  },
});

export default theme;
