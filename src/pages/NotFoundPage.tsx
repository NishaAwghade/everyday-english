import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <div className="container-page py-20 text-center">
      <PageMeta title="Page Not Found" />
      <p className="text-xs font-bold uppercase tracking-wider text-sage-700">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold text-forest-900">
        Page Not Found
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-forest-700">
        The lesson or page you requested could not be found. Use the links below to return to the
        curriculum.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
        <Link to="/learn" className="btn-secondary">
          Explore Lessons
        </Link>
        <Link to="/search" className="btn-subtle">
          Search Everyday English
        </Link>
      </div>
    </div>
  );
}
