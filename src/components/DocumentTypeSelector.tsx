import Box from '@mui/material/Box';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import type { DocumentType } from '../types/ocr';
import { getDocTypeLabel } from '../utils/docTypeLabels';

interface DocumentTypeSelectorProps {
  value: DocumentType | null;
  onChange: (type: DocumentType) => void;
  disabled?: boolean;
}

const DOC_TYPES: DocumentType[] = ['NCB', 'GAP_COVER', 'POLICY_SCHEDULE'];

export default function DocumentTypeSelector({
  value,
  onChange,
  disabled = false,
}: DocumentTypeSelectorProps) {
  return (
    <Box>
      <Typography variant="subtitle2" gutterBottom>
        Document Type
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_e, newValue: DocumentType | null) => {
          if (newValue !== null) onChange(newValue);
        }}
        fullWidth
        disabled={disabled}
        size="small"
      >
        {DOC_TYPES.map((dt) => (
          <ToggleButton key={dt} value={dt} sx={{ textTransform: 'none' }}>
            {getDocTypeLabel(dt)}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}
