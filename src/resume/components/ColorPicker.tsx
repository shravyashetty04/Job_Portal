import { useResume } from '../context/ResumeContext';
import type { ColorTheme } from '../types';

const COLORS: { key: ColorTheme; hsl: string; label: string }[] = [
  { key: 'teal', hsl: 'hsl(168, 60%, 40%)', label: 'Teal' },
  { key: 'navy', hsl: 'hsl(220, 60%, 35%)', label: 'Navy' },
  { key: 'burgundy', hsl: 'hsl(345, 60%, 35%)', label: 'Burgundy' },
  { key: 'forest', hsl: 'hsl(150, 50%, 30%)', label: 'Forest' },
  { key: 'charcoal', hsl: 'hsl(0, 0%, 25%)', label: 'Charcoal' }
];

export function ColorPicker() {
  const { colorTheme, setColorTheme } = useResume();

  return (
    <div className="color-picker" data-noprint>
      <div className="color-picker-label">Color Theme</div>
      <div className="color-circles">
        {COLORS.map(({ key, hsl, label }) => (
          <button
            key={key}
            type="button"
            className={`color-circle ${colorTheme === key ? 'active' : ''}`}
            onClick={() => setColorTheme(key)}
            title={label}
            style={{ backgroundColor: hsl }}
            aria-label={label}
          >
            {colorTheme === key && <span className="color-checkmark">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
