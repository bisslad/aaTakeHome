import Box from '@mui/material/Box';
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
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      {DOC_TYPES.map((dt) => {
        const isSelected = value === dt;
        return (
          <Box
            key={dt}
            component="button"
            type="button"
            disabled={disabled}
            onClick={() => onChange(dt)}
            sx={{
              flex: { xs: '1 1 100%', sm: '1 1 0' },
              px: 2,
              py: 1.25,
              border: '2px solid',
              borderColor: isSelected ? 'primary.main' : 'grey.300',
              borderRadius: 0,
              bgcolor: isSelected ? 'primary.main' : 'background.paper',
              color: isSelected ? '#2D2D2D' : 'text.primary',
              fontWeight: isSelected ? 700 : 500,
              fontSize: '0.875rem',
              fontFamily: 'inherit',
              cursor: disabled ? 'default' : 'pointer',
              opacity: disabled ? 0.5 : 1,
              transition: 'all 0.2s ease',
              outline: 'none',
              '&:hover:not(:disabled)': {
                borderColor: 'primary.main',
                bgcolor: isSelected ? 'primary.dark' : 'rgba(255, 184, 0, 0.08)',
              },
              '&:focus-visible': {
                outline: '2px solid',
                outlineColor: 'primary.main',
                outlineOffset: 2,
              },
            }}
          >
            {getDocTypeLabel(dt)}
          </Box>
        );
      })}
    </Box>
  );
}
