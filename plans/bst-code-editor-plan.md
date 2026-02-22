# BST Code Editor Integration Plan

**Status:** Completed ✅

## Goals

- Add a Monaco-based code editor to the BST visualizer page with a client-side execution sandbox.
- Allow users to run code, re-run after edits, reset to the preset default, and update editor content from presets on explicit action.
- Display runtime errors in the editor and reflect errors on the canvas (error state + disabled playback).
- Keep the experience consistent with the current preset system and visual playback model.

## Scope & Key Decisions

- Target page: BST visualizer ([`app/bst/page.tsx`](app/bst/page.tsx)).
- Editor library: Monaco.
- Execution model: client-side sandbox; user code exports `run(tree)` returning `BstEvent[]`.
- Input to user code: mutable BST instance (current state).
- Preset behavior: editor content updates only via explicit action (Load preset / Reset to preset).
- Error UX: canvas shows error overlay and playback disabled.

## Data Model Updates

- Extend preset definitions to include default starter code.
  - Update [`data/explore-catalog.ts`](data/explore-catalog.ts) presets to include a `code` string.
- Optional: add a `defaultCode` at entry level to share common template (fallback when no preset selected).

## UI/UX Plan

- Layout: split view (left column contains existing controls + new editor panel; right column canvas).
- Editor panel:
  - Header with preset selector, “Load preset code”, “Run”, and “Reset to preset”.
  - Monaco editor area with syntax highlighting + error markers.
  - Inline error summary beneath editor when `run()` fails.
- Error state:
  - Canvas overlay banner with error message and a disabled playback control state.
  - Preserve last successful events, but do not allow play/step while error is active.

## Execution/Sandbox Strategy

- Bundle a small runtime wrapper that:
  - Injects safe helpers (`createEvent`, `insertValue`, `deleteValue`, `findValue`, `traverseBst`) into the execution context.
  - Evaluates user code and extracts `run` function.
  - Executes `run(tree)` and validates output is `BstEvent[]`.
- Guardrails:
  - Timeout protection for long-running code.
  - Catch and surface exceptions to editor + canvas.

## Component Structure & State Flow

- Create a new component folder:
  - `components/BstCodeEditor/`
    - `BstCodeEditor.tsx`
    - `index.ts`
    - `utils/runner.ts`
- Integrate into [`components/BstVisualizer/BstVisualizer.tsx`](components/BstVisualizer/BstVisualizer.tsx):
  - Manage shared state: `editorCode`, `runError`, `events`, `isPlaybackEnabled`.
  - Provide callbacks for `onRun`, `onResetToPreset`, `onLoadPresetCode`.

## Error Handling Pipeline

- On run:
  - Clear previous error markers.
  - Try executing sandboxed code.
  - On error:
    - Set `runError` state.
    - Update Monaco markers (line/column if available).
    - Set `isPlaybackEnabled` to false; show canvas error overlay.
- On successful run:
  - Clear error state and markers.
  - Replace `events` and reset playback.

## Acceptance Checks

- Editor renders on BST page in split layout and is responsive.
- Running valid code updates the canvas playback events.
- Re-running after edits updates events and playback resets.
- Runtime errors display in editor and show canvas error state; playback disabled.
- Reset restores preset code and clears errors.
- Preset selection does not auto-overwrite editor until “Load preset code” is used.

## Documentation Updates

- Update [`docs/Project-Assignment.md`](docs/Project-Assignment.md) after implementation:
  - Describe editor integration, sandbox approach, and preset code model changes.
  - Record error-handling UX and acceptance validation.
