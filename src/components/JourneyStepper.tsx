import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import { JOURNEY_STAGES } from '../hooks/useUploadJourney';
import { getDocTypeLabel } from '../utils/docTypeLabels';

interface JourneyStepperProps {
  currentStep: number;
  completedSteps: boolean[];
}

export default function JourneyStepper({ currentStep, completedSteps }: JourneyStepperProps) {
  return (
    <Stepper
      activeStep={currentStep}
      alternativeLabel
      sx={{
        mb: 4,
        '& .MuiStepIcon-root.Mui-active': {
          color: 'primary.main',
        },
        '& .MuiStepIcon-root.Mui-completed': {
          color: 'primary.main',
        },
        '& .MuiStepLabel-label.Mui-active': {
          fontWeight: 600,
          color: 'text.primary',
        },
        '& .MuiStepLabel-label.Mui-completed': {
          color: 'text.secondary',
        },
      }}
    >
      {JOURNEY_STAGES.map((stage, index) => (
        <Step key={stage} completed={completedSteps[index] ?? false}>
          <StepLabel>
            {getDocTypeLabel(stage)}
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}
