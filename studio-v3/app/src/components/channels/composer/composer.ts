import type { ReactNode } from 'react';
import type { ComposerDraft } from './draft';
import type { OpcRunConfig } from '@/lib/opc/config';
export type ComposerProps = {
  opcConfig?: OpcRunConfig; opcInvalid?: boolean;
  className?: string; editorClassName?: string; compact?: boolean; dictates?: boolean;
  draftKey?: string; initialValue?: string; initialFiles?: readonly never[];
  disabled?: boolean; pending?: boolean; placeholder?: string; label?: string;
  modelPicker?: ReactNode;
  onQueue?: (draft: ComposerDraft) => void;
  onSubmit?: (draft: ComposerDraft) => void | Promise<void>;
  onSendHeld?: () => void;
};
