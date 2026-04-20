import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { formatFileSize } from '../utils/fileValidation';

interface FilePreviewProps {
  file: File;
  onRemove: () => void;
  disabled?: boolean;
}

function getFileIcon(type: string) {
  if (type === 'application/pdf') return <PictureAsPdfIcon color="error" />;
  if (type.startsWith('image/')) return <ImageIcon color="primary" />;
  return <InsertDriveFileIcon />;
}

export default function FilePreview({ file, onRemove, disabled = false }: FilePreviewProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        p: 2,
        border: '2px solid',
        borderColor: 'primary.main',
        borderRadius: 0,
        bgcolor: 'rgba(255, 184, 0, 0.04)',
      }}
    >
      {getFileIcon(file.type)}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body2" sx={{ fontWeight: 500 }} noWrap>
          {file.name}
        </Typography>
        <Chip
          label={formatFileSize(file.size)}
          size="small"
          sx={{
            mt: 0.5,
            bgcolor: 'grey.100',
            fontWeight: 500,
            fontSize: '0.75rem',
          }}
        />
      </Box>
      <IconButton
        size="small"
        onClick={onRemove}
        disabled={disabled}
        aria-label="Remove file"
        sx={{
          '&:hover': { color: 'error.main' },
        }}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
