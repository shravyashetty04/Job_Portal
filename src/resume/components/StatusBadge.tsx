import { useResume } from '../context/ResumeContext';
import { isShipped } from '../utils/proof';

export function StatusBadge() {
  const { data, proof } = useResume();
  const shipped = isShipped(data, proof);

  return (
    <span className={`status-badge ${shipped ? 'shipped' : 'in-progress'}`}>
      {shipped ? 'Shipped' : 'In Progress'}
    </span>
  );
}
