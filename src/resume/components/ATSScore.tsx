import { useResume } from '../context/ResumeContext';
import {
  computeATSScore,
  getATSScoreLabel,
  getATSScoreZone,
  getImprovementSuggestions
} from '../utils/ats';

function CircularProgress({ score }: { score: number }) {
  const zone = getATSScoreZone(score);
  const label = getATSScoreLabel(score);
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const strokeColor =
    zone === 'red' ? '#dc2626' : zone === 'amber' ? '#d97706' : '#16a34a';

  return (
    <div className={`ats-circular ats-zone-${zone}`}>
      <svg viewBox="0 0 100 100" className="ats-circle-svg">
        <circle
          className="ats-circle-bg"
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="8"
        />
        <circle
          className="ats-circle-progress"
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          stroke={strokeColor}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <div className="ats-circle-content">
        <span className="ats-circle-value">{score}</span>
        <span className="ats-circle-label">{label}</span>
      </div>
    </div>
  );
}

export function ATSScore() {
  const { data } = useResume();
  const score = computeATSScore(data);
  const suggestions = getImprovementSuggestions(data);

  return (
    <div className="ats-score" data-noprint>
      <div className="ats-label">ATS Readiness Score</div>
      <CircularProgress score={score} />
      {suggestions.length > 0 && (
        <div className="ats-improvements">
          <div className="ats-improvements-label">Improvement suggestions</div>
          <ul>
            {suggestions.map((s, i) => (
              <li key={i}>{s.text}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
