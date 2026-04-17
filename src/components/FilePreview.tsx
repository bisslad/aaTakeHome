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
        p: 1.5,
        border: '1px solid',
        borderColor: 'grey.300',
        borderRadius: 1,
        bgcolor: 'grey.50',
      }}
    >
      {getFileIcon(file.type)}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography variant="body2" noWrap>
          {file.name}
        </Typography>
        <Chip label={formatFileSize(file.size)} size="small" variant="outlined" />
      </Box>
      <IconButton size="small" onClick={onRemove} disabled={disabled} aria-label="Remove file">
        <CloseIcon fontSize="small" />
      </IconButton>
    </Box>
  );
}
