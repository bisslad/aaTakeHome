import HelpOutlineIcon from '@mui/icons-material/HelpOutlineOutlined';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

export default function Header() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: '#2D2D2D',
        borderBottom: '3px solid',
        borderColor: 'primary.main',
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          maxWidth: 600,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, sm: 3 },
          minHeight: { xs: 56 },
        }}
      >
        {/* AA Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              bgcolor: 'primary.main',
              borderRadius: '50%',
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography
              variant="body1"
              sx={{ fontWeight: 800, color: '#2D2D2D', fontSize: '0.85rem', lineHeight: 1 }}
            >
              AA
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{ color: '#FFFFFF', fontWeight: 500, display: { xs: 'none', sm: 'block' } }}
          >
            Car Insurance
          </Typography>
        </Box>

        {/* Help link */}
        <Link
          href="#"
          underline="none"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            color: '#FFFFFF',
            fontSize: '0.875rem',
            '&:hover': { color: 'primary.main' },
          }}
        >
          <HelpOutlineIcon sx={{ fontSize: 18 }} />
          Help
        </Link>
      </Toolbar>
    </AppBar>
  );
}
