import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        textAlign: 'center',
        py: 3,
        mt: 4,
      }}
    >
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        Be{' '}
        <Box component="span" sx={{ color: 'primary.main', fontSize: '1.1em' }}>
          &#x1F49B;
        </Box>{' '}
        Safe.
      </Typography>
      <Typography
        variant="caption"
        sx={{ color: 'text.secondary', display: 'block', mt: 0.5 }}
      >
        The AA &middot; AA Ireland Limited trading as AA Insurance is regulated
        by the Central Bank of Ireland.
      </Typography>
    </Box>
  );
}
