import type { HTMLAttributes } from 'react';
import type { VariantProps } from 'class-variance-authority';

import type { buttonVariants } from '@/components/ui/button';

export type ControlAction = {
  id: string;
  label: string;
  onClick: () => void;
  variant?: VariantProps<typeof buttonVariants>['variant'];
  disabled?: boolean;
};

export type ControlTextField = {
  type: 'text';
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>['inputMode'];
  disabled?: boolean;
  onChange: (value: string) => void;
  helpText?: string;
};

export type ControlSelectField = {
  type: 'select';
  id: string;
  label: string;
  value: string;
  options: Array<{ label: string; value: string }>;
  disabled?: boolean;
  onChange: (value: string) => void;
  helpText?: string;
};

export type ControlRangeField = {
  type: 'range';
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
  onChange: (value: number) => void;
  valueFormatter?: (value: number) => string;
  helpText?: string;
};

export type ControlField = ControlTextField | ControlSelectField | ControlRangeField;

export type ControlSection = {
  id: string;
  title?: string;
  description?: string;
  fields?: ControlField[];
  actions?: ControlAction[];
  dataTour?: string;
};
