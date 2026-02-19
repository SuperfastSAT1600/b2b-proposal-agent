'use client';

interface SuggestedActionsProps {
  actions: { label: string; prompt: string }[];
  onSelect: (prompt: string) => void;
  disabled?: boolean;
}

export default function SuggestedActions({ actions, onSelect, disabled }: SuggestedActionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action) => (
        <button
          key={action.label}
          onClick={() => onSelect(action.prompt)}
          disabled={disabled}
          className="px-3 py-1.5 text-xs font-medium bg-[var(--bg-tertiary)] border border-[var(--border)] rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent)] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {action.label}
        </button>
      ))}
    </div>
  );
}
