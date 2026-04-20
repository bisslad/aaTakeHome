# AA Ireland — Document Upload Portal

A customer-facing document upload portal for AA Ireland's motor insurance journey. Customers are guided through a three-stage process to upload and verify supporting documents — No Claims Bonus Letter, Gap in Cover Letter, and Policy Schedule — with each document validated by a simulated OCR service providing real-time progress feedback. Journey progress and upload history persist across page refreshes via `sessionStorage`.

## Features

- **Guided 3-stage journey** — horizontal stepper walks customers through each required document type in order
- **Drag-and-drop file upload** — drop zone with click-to-browse fallback; accepts PDF, JPG, and PNG up to 10 MB
- **Real-time verification feedback** — progress bar with phase-specific messages (uploading → scanning → result), powered by `onProgress` callbacks
- **Cancellation support** — in-flight uploads can be cancelled via `AbortController`
- **Upload history** — tracks up to 5 submissions per session with status chips and removal
- **Session persistence** — journey stage and upload history survive page refreshes (`sessionStorage`)
- **Accessibility** — ARIA live regions, keyboard-navigable drop zone, focus-visible indicators, semantic HTML landmarks

## Quick Start

```bash
npm install (requires node v22+)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite development server |
| `npm run build` | Production build (TypeScript + Vite) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | ESLint check |
| `npm test` | Run unit tests (Vitest) |
| `npm run test:watch` | Run tests in watch mode |

## Architecture

### Tech Stack

- **React 19** with **TypeScript ~6.0** (strict mode) — bootstrapped via **Vite 8**
- **MUI 9** (Material UI) + **Emotion** — component library and theming
- **Vitest 4** + **React Testing Library** — unit testing with jsdom

### Folder Structure

```
src/
  App.tsx                        # Root — orchestrates journey, upload, and history
  main.tsx                       # Entry point (StrictMode wrapper)
  theme.ts                       # MUI theme — AA Ireland brand colours, focus indicators
  components/
    Header.tsx                   # Sticky app bar with AA logo and branding
    Footer.tsx                   # Regulatory footer text
    JourneyStepper.tsx           # Horizontal stepper showing 3-stage progress
    StepCard.tsx                 # Animated card wrapper with Fade transitions
    UploadForm.tsx               # Two-step container: file selection → processing/result
    DropZone.tsx                 # Drag-and-drop + click-to-browse upload area
    FilePreview.tsx              # Selected file info with type icon and size chip
    StatusPanel.tsx              # State-driven feedback (progress, success, rejection, error)
    SuccessCard.tsx              # Verified document summary with extracted data table
    RejectionCard.tsx            # Rejection reason display with human-readable messages
    UploadHistory.tsx            # Session history list with status chips and removal
  hooks/
    useDocumentUpload.ts         # Upload lifecycle state machine (7 states)
    useUploadJourney.ts          # 3-stage journey navigation with sessionStorage sync
    useUploadHistory.ts          # Upload history management with sessionStorage persistence
    uploadHistoryReducer.ts      # Reducer + actions for history state
    __tests__/
      uploadHistoryReducer.test.ts
      useUploadJourney.test.ts
  services/
    mockOcrService.ts            # Mock OCR service — configurable rates and delays
    __tests__/
      mockOcrService.test.ts
      progressCallbacks.test.ts
  types/
    ocr.ts                       # Shared TypeScript types and interfaces
  utils/
    fileValidation.ts            # Client-side file type + size validation (10 MB limit)
    reasonMapping.ts             # Error/rejection code → plain English mapping
    docTypeLabels.ts             # DocumentType → human-readable labels
    __tests__/
      fileValidation.test.ts
      reasonMapping.test.ts
  test/
    setup.ts                     # Test environment setup (@testing-library/jest-dom)
```

### User Flow

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐    ┌────────────┐
│  Stage 1: NCB   │ →  │ Stage 2: GAP    │ →  │ Stage 3: Policy │ →  │  Complete   │
│  (No Claims     │    │ (Gap in Cover   │    │ (Policy         │    │  (All docs  │
│   Bonus Letter) │    │  Letter)        │    │  Schedule)      │    │   verified) │
└─────────────────┘    └─────────────────┘    └─────────────────┘    └────────────┘
```

Each stage follows the same flow:

1. **Select file** — drag-and-drop or click to browse (PDF, JPG, PNG ≤ 10 MB)
2. **Submit** — triggers the mock OCR service
3. **Processing** — real-time progress bar with phase messages; can be cancelled
4. **Result** — success (continue to next stage), rejection (retry with a different file), or error (retry)

Additional navigation:
- **Go Back** — return to the previous document stage
- **Start Over** — clear all history and restart from Stage 1
- **Upload History** — view/remove past submissions (max 5 entries)

### Key Design Decisions

**Three Custom Hooks**
Concerns are separated into three hooks that each own a distinct slice of state:
- `useDocumentUpload` — individual file upload lifecycle (`selectFile`, `submit`, `retry`, `cancel`, `reset`)
- `useUploadJourney` — stage navigation (`advanceStage`, `goBackStage`, `resetJourney`) with `sessionStorage` sync
- `useUploadHistory` — submission tracking via `useReducer` with `sessionStorage` persistence (max 5 entries)

Components are purely presentational — they receive state and callbacks via props.

**State Machine**
The upload lifecycle is modelled as 7 distinct states: `IDLE → SELECTED → UPLOADING → SCANNING → SUCCESS | REJECTED | ERROR`. Each state maps to a visually distinct UI in the `StatusPanel` component, with `Fade` transitions between steps.

**Session Persistence**
Both the journey stage index (`aa-upload-journey`) and upload history (`aa-upload-history`) are synced to `sessionStorage`. Values are validated on load — corrupt or out-of-range data falls back to clean defaults.

**MUI Theming**
MUI 9 provides consistent styling, built-in transitions (`Fade`, `LinearProgress`), and a theme system used to enforce AA Ireland brand colours (gold `#FFB800`, dark `#2D2D2D`) with WCAG-compliant contrast ratios on success/warning/error states.

### Mock OCR Service

The mock service (`src/services/mockOcrService.ts`) simulates a two-phase OCR pipeline:

1. **Upload phase** (500–1 000 ms) — file transfer simulation
2. **Scan phase** (800–2 500 ms) — document analysis simulation
3. **Outcome** — 70% success, 25% rejection, 5% network error

Configurable constants at the top of the file control all rates and delay ranges. The service is a pure async function with:
- **Progress callbacks** — `onProgress(phase, percent)` fires at four typed phases (`UPLOAD_START` → `UPLOAD_COMPLETE` → `SCAN_START` → `SCAN_COMPLETE`)
- **Abort support** — accepts an `AbortSignal` for cancellation
- **Typed responses** — returns document-type-specific extracted data (e.g. `yearsNoClaims` for NCB, `gapDays` for GAP_COVER, `insurer` for POLICY_SCHEDULE)

### Accessibility

- `role="status"` with `aria-live="polite"` on the status panel for screen reader announcements
- Keyboard-navigable drop zone — `Enter`/`Space` to open the file picker; `role="button"` + `tabIndex`
- Focus-visible indicators — 2px gold outline with 2px offset on all interactive elements
- Semantic HTML — `<header>`, `<main>`, `<footer>` landmarks; `<ul>`/`<li>` for history list
- `aria-hidden` on inactive step cards to prevent stale content from being announced

## Testing

47 tests across 6 test files, run via Vitest with jsdom:

| Test File | Coverage |
|-----------|----------|
| `uploadHistoryReducer.test.ts` | Reducer actions: add, remove, clear, max-entry boundary |
| `useUploadJourney.test.ts` | Stage navigation, sessionStorage persistence, boundary conditions, go-back |
| `mockOcrService.test.ts` | Success/rejection outcomes per document type, acceptance of all valid types |
| `progressCallbacks.test.ts` | Phase progression, backward compatibility without options |
| `fileValidation.test.ts` | MIME type validation, file size limits, edge cases |
| `reasonMapping.test.ts` | Rejection and error code → message mapping |

```bash
npm test              # single run
npm run test:watch    # watch mode
```

## Future Improvements / If I had more time

- **Better display of core upload progress** — A more granular way of displaying the upload and scan progress to the user would be beneficial, making better use of the progress events.
- **Extract text strings into external file** — Maintaining UI strings in a separate json file has numerous benefits, such as translation or localisation support etc.
- **Better integration with established design system / UI library** — Although efforts have been made to adhere closely to the brand identity of the AA, there are some divergences that could be addressed
- **E2E tests** — Playwright or Cypress covering the full upload journey end-to-end.
- **Error boundary** — React error boundary wrapping the upload portal for graceful crash recovery.
- **File thumbnails** — PDF page preview or image thumbnail before submission would be a nice to have and good feedback to the user. 
- **Upload to tmp directory** — The solution as provided only simulates retries. Uploading to a tmp dir for successfully uploaded docs would be a better way of handling this.
- **Adding config numbers to an external file** — Make configuration parametric or otherwise more flexible, such as for testing purposes to pass in different variabel values to simulate different scenarios.
