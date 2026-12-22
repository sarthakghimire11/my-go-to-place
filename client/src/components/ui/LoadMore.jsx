import Spinner from './Spinner.jsx';
import { ErrorState } from './States.jsx';

export default function LoadMore({ list }) {
  if (list.error) return <div className="mt-4"><ErrorState message={list.error} onRetry={list.retry} /></div>;
  if (list.isLoading) return <Spinner />;
  if (!list.hasMore) return null;
  return (
    <div className="mt-8 text-center">
      <button type="button" className="btn-ghost" onClick={list.loadMore}>Show more</button>
    </div>
  );
}
