import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="home-page">
      <h1 className="home-headline">Build a Resume That Gets Read.</h1>
      <Link to="/resume/builder" className="home-cta">Start Building</Link>
    </div>
  );
}
