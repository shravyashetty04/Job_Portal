import { useState } from 'react';
import type { KeyboardEvent } from 'react';

interface TagInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
}

export function TagInput({ value, onChange, placeholder = 'Type and press Enter' }: TagInputProps) {
  const [input, setInput] = useState('');

  const add = (s: string) => {
    const t = s.trim();
    if (!t || value.includes(t)) return;
    onChange([...value, t]);
    setInput('');
  };

  const remove = (i: number) => {
    onChange(value.filter((_, j) => j !== i));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      add(input);
    }
  };

  return (
    <div className="tag-input">
      <div className="tag-pills">
        {value.map((v, i) => (
          <span key={i} className="tag-pill">
            {v}
            <button type="button" onClick={() => remove(i)} aria-label="Remove">×</button>
          </span>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="tag-input-field"
      />
    </div>
  );
}
