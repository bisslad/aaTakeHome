import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { OcrResult } from '../types/ocr';
import { getDocTypeLabel } from '../utils/docTypeLabels';

interface SuccessCardProps {
  result: OcrResult;
}

function renderExtractedData(data: Record<string, unknown>) {
  const entries = Object.entries(data);
  if (entries.length === 0) return null;

  const labelMap: Record<string, string> = {
    yearsNoClaims: 'Years No Claims',
    gapDays: 'Gap in Cover (days)',
    insurer: 'Previous Insurer',
  };

  return (
    <Stack spacing={0.5} sx={{ mt: 1 }}>
      {entries.map(([key, value]) => (
        <Typography key={key} variant="body2" color="text.secondary">
          <strong>{labelMap[key] ?? key}:</strong> {String(value)}
        </Typography>
      ))}
    </Stack>
  );
}

export default function SuccessCard({ result }: SuccessCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        border: '1px solid',
        borderColor: 'success.main',
        borderLeft: '4px solid',
        borderLeftColor: 'success.main',
        bgcolor: 'success.light',
      }}
    >
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 1 }}>
          <CheckCircleIcon color="success" sx={{ fontSize: 28 }} />
          <Typography variant="h6" sx={{ color: 'success.main' }}>
            Document Verified Successfully
          </Typography>
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary', ml: 5.5 }}>
          {getDocTypeLabel(result.docType)}
        </Typography>
        {result.extractedData && (
          <Box sx={{ ml: 5.5 }}>{renderExtractedData(result.extractedData)}</Box>
        )}
      </CardContent>
    </Card>
  );
}
