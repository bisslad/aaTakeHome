import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CloseIcon from '@mui/icons-material/Close';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { MAX_ENTRIES } from '../hooks/useUploadHistory';
import type { HistoryEntry } from '../types/ocr';
import { getDocTypeLabel } from '../utils/docTypeLabels';

interface UploadHistoryProps {
  entries: HistoryEntry[];
  isAtLimit: boolean;
  onRemove: (id: string) => void;
}

function getOutcomeChip(status: HistoryEntry['status']) {
  switch (status) {
    case 'verified':
      return (
        <Chip
          icon={<CheckCircleIcon />}
          label="Verified"
          size="small"
          sx={{ bgcolor: '#E8F5E9', color: '#1B5E20', fontWeight: 600 }}
        />
      );
    case 'rejected':
      return (
        <Chip
          icon={<WarningAmberIcon />}
          label="Rejected"
          size="small"
          sx={{ bgcolor: '#FFF3E0', color: '#C45000', fontWeight: 600 }}
        />
      );
    case 'error':
      return (
        <Chip
          icon={<ErrorOutlineIcon />}
          label="Error"
          size="small"
          sx={{ bgcolor: '#FFEBEE', color: '#B71C1C', fontWeight: 600 }}
        />
      );
  }
}

function formatTimestamp(ts: number): string {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function UploadHistory({ entries, isAtLimit, onRemove }: Readonly<UploadHistoryProps>) {
  if (entries.length === 0) return null;

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h6" sx={{ mb: 2, color: 'text.primary' }}>
        Upload History
      </Typography>

      {isAtLimit && (
        <Alert severity="info" sx={{ mb: 2 }}>
          You have reached the maximum of {MAX_ENTRIES} document uploads for this session.
          {' '}You may remove failed or rejected uploads to continue.
        </Alert>
      )}

      <Stack component="ul" role="list" spacing={1.5} sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {entries.map((entry) => (
          <Paper
            component="li"
            key={entry.id}
            elevation={0}
            sx={{
              p: 2,
              border: '1px solid',
              borderColor: 'grey.200',
              display: 'flex',
              alignItems: 'center',
              gap: 2,
            }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                {entry.fileName}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {getDocTypeLabel(entry.docType)}
              </Typography>
            </Box>
            {getOutcomeChip(entry.status)}
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', whiteSpace: 'nowrap' }}
            >
              {formatTimestamp(entry.timestamp)}
            </Typography>
            <IconButton
              size="small"
              onClick={() => onRemove(entry.id)}
              aria-label={`Remove ${entry.fileName}`}
              sx={{ color: 'text.disabled', '&:hover': { color: 'error.main' } }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Paper>
        ))}
      </Stack>

      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mt: 1.5, textAlign: 'center' }}>
        {entries.length} of {MAX_ENTRIES} documents uploaded
      </Typography>
    </Box>
  );
}
