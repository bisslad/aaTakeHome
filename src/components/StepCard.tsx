import Box from '@mui/material/Box';
import Fade from '@mui/material/Fade';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

interface StepCardProps {
  visible: boolean;
  question: string;
  subtitle?: string;
  children: ReactNode;
}

export default function StepCard({ visible, question, subtitle, children }: Readonly<StepCardProps>) {
  return (
    <Fade in={visible} timeout={400}>
      <Paper
        elevation={0}
        aria-hidden={!visible}
        sx={{
          p: { xs: 3, sm: 4 },
          border: '1px solid',
          borderColor: 'grey.200',
          mb: 2,
          ...(!visible && {
            position: 'absolute',
            visibility: 'hidden',
            pointerEvents: 'none',
          }),
        }}
      >
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h5"
            component="h2"
            sx={{ color: 'text.primary', mb: 0.5 }}
          >
            {question}
          </Typography>
          {subtitle && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        {children}
      </Paper>
    </Fade>
  );
}
