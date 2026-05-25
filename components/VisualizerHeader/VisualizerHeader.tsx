'use client';

import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { VisualizerPreset } from '@/data/visualizer-presets';

interface VisualizerHeaderProps {
  title: string;
  subtitle?: string;
  presets?: VisualizerPreset[];
  selectedPresetId?: string;
  onPresetChange?: (presetId: string) => void;
  actionLabel?: string;
  onActionClick?: () => void;
}

export function VisualizerHeader({
  title,
  subtitle,
  presets = [],
  selectedPresetId,
  onPresetChange,
  actionLabel,
  onActionClick,
}: VisualizerHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border/60 px-4 py-4 md:flex-row md:items-end md:justify-between">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        {presets.length > 0 && onPresetChange ? (
          <div className="min-w-[220px] space-y-1">
            <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Presets
            </label>
            <Select value={selectedPresetId} onValueChange={onPresetChange}>
              <SelectTrigger aria-label="Select a visualizer preset">
                <SelectValue placeholder="Choose a preset" />
              </SelectTrigger>
              <SelectContent>
                {presets.map((preset) => (
                  <SelectItem key={preset.id} value={preset.id}>
                    {preset.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}

        {actionLabel && onActionClick ? (
          <Button variant="outline" onClick={onActionClick}>
            {actionLabel}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
