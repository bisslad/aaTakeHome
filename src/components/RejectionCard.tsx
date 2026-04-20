import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { mapReasonToMessage } from '../utils/reasonMapping';

interface RejectionCardProps {
  reason: string;
}

export default function RejectionCard({ reason }: RejectionCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'warning.main',
        borderLeft: '4px solid',
        borderLeftColor: 'warning.main',
        bgcolor: 'warning.light',
      }}
    >
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1 }}>
          <WarningAmberIcon color="warning" sx={{ fontSize: 28 }} />
          <Typography variant="h6" sx={{ color: 'warning.main' }}>
            Document Could Not Be Verified
          </Typography>
        </Stack>
        <Box sx={{ ml: 5.5 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {mapReasonToMessage(reason)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
