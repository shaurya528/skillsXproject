'use client';

import { useState, type KeyboardEvent } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FormField, controlClasses } from './form-field';

interface TagInputProps {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  hint?: string;
  error?: string;
  placeholder?: string;
  maxItems?: number;
  maxLength?: number;
  className?: string;
}

export function TagInput({
  label,
  value,
  onChange,
  hint,
  error,
  placeholder,
  maxItems = 20,
  maxLength = 50,
  className,
}: TagInputProps) {
  const [draft, setDraft] = useState('');

  function addTag(raw: string) {
    const tag = raw.trim().slice(0, maxLength);
    if (!tag) return;
    if (value.length >= maxItems) return;
    // the same word twice (in any letter case) is ignored
    if (value.some((existing) => existing.toLowerCase() === tag.toLowerCase())) {
      setDraft('');
      return;
    }
    onChange([...value, tag]);
    setDraft('');
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault(); // Enter must not submit the form
      addTag(draft);
    } else if (event.key === 'Backspace' && draft === '' && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  }

  return (
    <FormField label={label} hint={hint} error={error} className={className}>
      {(control) => (
        <div
          className={cn(
            controlClasses(!!error),
            'flex min-h-11 flex-wrap items-center gap-2 py-1.5 focus-within:ring-2 focus-within:ring-primary'
          )}
        >
          {value.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 rounded-full bg-primary-soft py-1 pl-3 pr-1 text-sm text-primary"
            >
              {tag}
              <button
                type="button"
                onClick={() => onChange(value.filter((existing) => existing !== tag))}
                aria-label={`Remove ${tag}`}
                className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-primary/10"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </span>
          ))}
          <input
            {...control}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
            onBlur={() => addTag(draft)}
            placeholder={value.length === 0 ? placeholder : undefined}
            className="min-w-32 flex-1 bg-transparent py-1 text-base outline-none"
          />
        </div>
      )}
    </FormField>
  );
}
