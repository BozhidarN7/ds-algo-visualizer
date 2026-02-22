import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

import type { ControlField, ControlSection } from './types';

type ControlsPanelProps = {
  title: string;
  sections: ControlSection[];
  footerActions?: ControlSection['actions'];
};

function shouldShowSectionTitle(section: ControlSection) {
  if (!section.title) {
    return false;
  }

  if (!section.fields || section.fields.length !== 1) {
    return true;
  }

  return section.title.trim().toLowerCase() !== section.fields[0].label.trim().toLowerCase();
}

function renderField(sectionId: string, field: ControlField) {
  if (field.type === 'text') {
    return (
      <div key={`${sectionId}-${field.id}`} className="flex flex-col gap-2">
        <label className="text-sm font-semibold">{field.label}</label>
        <input
          value={field.value}
          onChange={(event) => {
            field.onChange(event.target.value);
          }}
          className="h-10 rounded-xl border border-border/70 bg-background px-3 text-sm"
          placeholder={field.placeholder}
          disabled={field.disabled}
          inputMode={field.inputMode}
        />
        {field.helpText ? <p className="text-xs text-muted-foreground">{field.helpText}</p> : null}
      </div>
    );
  }

  if (field.type === 'select') {
    return (
      <div key={`${sectionId}-${field.id}`} className="flex flex-col gap-2">
        <label className="text-sm font-semibold">{field.label}</label>
        <select
          value={field.value}
          onChange={(event) => {
            field.onChange(event.target.value);
          }}
          className="h-10 rounded-xl border border-border/70 bg-background px-3 text-sm"
          disabled={field.disabled}
        >
          {field.options.map((option: { label: string; value: string }) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {field.helpText ? <p className="text-xs text-muted-foreground">{field.helpText}</p> : null}
      </div>
    );
  }

  return (
    <div key={`${sectionId}-${field.id}`} className="flex flex-col gap-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold">{field.label}</span>
        <span className="text-muted-foreground">
          {field.valueFormatter ? field.valueFormatter(field.value) : `${field.value}`}
        </span>
      </div>
      <input
        type="range"
        min={field.min}
        max={field.max}
        step={field.step}
        value={field.value}
        onChange={(event) => {
          field.onChange(Number(event.target.value));
        }}
        className="h-2 w-full accent-foreground"
        disabled={field.disabled}
      />
      {field.helpText ? <p className="text-xs text-muted-foreground">{field.helpText}</p> : null}
    </div>
  );
}

function renderActions(sectionId: string, actions?: ControlSection['actions']) {
  if (!actions || actions.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action) => (
        <Button
          key={`${sectionId}-${action.id}`}
          variant={action.variant}
          onClick={action.onClick}
          disabled={action.disabled}
        >
          {action.label}
        </Button>
      ))}
    </div>
  );
}

export default function ControlsPanel({ title, sections, footerActions }: ControlsPanelProps) {
  return (
    <Card className="flex flex-col gap-6 border-border/70 p-6" data-tour="visualizer-controls">
      <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {title}
      </div>
      {sections.map((section) => (
        <div key={section.id} className="flex flex-col gap-4" data-tour={section.dataTour}>
          {shouldShowSectionTitle(section) ? (
            <label className="text-sm font-semibold">{section.title}</label>
          ) : null}
          {section.description ? (
            <p className="text-xs text-muted-foreground">{section.description}</p>
          ) : null}
          {section.fields ? section.fields.map((field) => renderField(section.id, field)) : null}
          {renderActions(section.id, section.actions)}
        </div>
      ))}
      {footerActions ? renderActions('footer', footerActions) : null}
    </Card>
  );
}
