import CheckCircleIcon from '@mui/icons-material/CheckCircle';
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
      sx={{
        borderLeft: 4,
        borderColor: 'success.main',
        bgcolor: 'success.light',
        opacity: 0.95,
      }}
    >
      <CardContent>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          <CheckCircleIcon color="success" />
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            Document Verified Successfully
          </Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {getDocTypeLabel(result.docType)}
        </Typography>
        {result.extractedData && renderExtractedData(result.extractedData)}
      </CardContent>
    </Card>
  );
}
