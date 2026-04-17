import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Typography from '@mui/material/Typography';
import { mapReasonToMessage } from '../utils/reasonMapping';

interface RejectionCardProps {
  reason: string;
}

export default function RejectionCard({ reason }: RejectionCardProps) {
  return (
    <Alert severity="warning" variant="outlined">
      <AlertTitle>Document Could Not Be Verified</AlertTitle>
      <Typography variant="body2">{mapReasonToMessage(reason)}</Typography>
    </Alert>
  );
}
