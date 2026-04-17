# AA Ireland — Document Upload Portal

A customer-facing document upload portal for AA Ireland's motor insurance journey. Customers upload supporting documents (No Claims Bonus Letter, Gap in Cover Letter, Policy Schedule) which are validated by a simulated AI OCR service with real-time status feedback.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other Commands

| Command | Description |
|---------|-------------|
| `npm run build` | Production build (TypeScript + Vite) |
| `npm run lint` | ESLint check |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:watch` | Run tests in watch mode |

## Architecture

### Tech Stack

- **React 19** with **TypeScript** (strict mode) — bootstrapped via Vite
- **MUI (Material UI)** — component library and styling
- **Vitest** + **React Testing Library** — unit testing

### Folder Structure

```
src/
  components/       # React UI components
    DocumentTypeSelector.tsx   # Document type toggle selector
    DropZone.tsx               # Drag-and-drop + click-to-browse upload area
    FilePreview.tsx            # Selected file info display
    UploadForm.tsx             # Container composing upload UI
    StatusPanel.tsx            # State-driven feedback display
    SuccessCard.tsx            # Verified document summary card
    RejectionCard.tsx          # Rejection reason display
  hooks/
    useDocumentUpload.ts       # Custom hook — full upload lifecycle state machine
  services/
    mockOcrService.ts          # Mock OCR service (no real API calls)
  types/
    ocr.ts                     # All shared TypeScript types
  utils/
    fileValidation.ts          # Client-side file type + size validation
    reasonMapping.ts           # Error code → plain English mapping
    docTypeLabels.ts           # DocumentType → human-readable labels
  theme.ts                     # MUI theme (AA Ireland brand colours)
  App.tsx                      # Root application composition
  main.tsx                     # Entry point
```

### Key Design Decisions

**Custom Hook (`useDocumentUpload`)**
All upload state management lives in a single hook that exposes a clean API (`selectFile`, `submit`, `retry`, `reset`). Components are purely presentational — they receive state and callbacks via props.

**Mock OCR Service**
A standalone TypeScript module with no DOM/React dependencies. Configurable constants at the top of the file control success rate (70%), delay ranges, and network error probability (5%). The service simulates a two-phase process (upload → scan) with randomised outcomes matching the spec's response matrix.

**MUI for Styling**
MUI was chosen for rapid, consistent UI development with built-in accessibility, theming, and transition components (`Fade`, `LinearProgress`, `CircularProgress`).

**State Machine Approach**
The upload lifecycle is modelled as 7 distinct states (`IDLE → SELECTED → UPLOADING → SCANNING → SUCCESS | REJECTED | ERROR`). Each state maps to a visually distinct UI in the `StatusPanel` component.

### Mock Service Design Rationale

The mock service (`src/services/mockOcrService.ts`) is designed to be:

1. **Realistic** — Two-phase delays simulate actual upload + OCR processing. Randomised outcomes reflect real-world variability.
2. **Configurable** — All constants (success rate, delay ranges, error rate) are clearly defined at the top of the file with JSDoc comments. Easy to adjust for testing or demos.
3. **Type-safe** — Fully typed inputs and outputs. Returns correct response shapes per document type as specified.
4. **Testable** — Pure async function with no side effects. Can be tested by mocking `Math.random()` and timers.

### What I'd Do With More Time

- **Session Upload History (Task 5)** — `useReducer`-based state to track multiple document submissions with persistent history list
- **Progress Callbacks (Task 6)** — `onProgress` callback with typed `UploadPhase` events and `AbortController` cancellation
- **Accessibility (Task 7)** — ARIA live regions, keyboard navigation, WCAG 2.1 AA contrast, screen reader announcements
- **E2E Tests** — Playwright or Cypress tests covering the full upload flow
- **Error Boundary** — React error boundary wrapping the upload portal
- **Animations** — Framer Motion for richer state transitions
- **File Preview** — PDF thumbnail / image preview before submission

## Environment Variables

See `.env.example`. No external API keys are required — all OCR services are mocked locally.
