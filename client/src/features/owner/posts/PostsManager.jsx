import { useState } from 'react';
import { ownerApi } from '../../../api/owner.api.js';
import ImagePicker from '../../../components/ui/ImagePicker.jsx';
import Spinner from '../../../components/ui/Spinner.jsx';
import { EmptyState, ErrorState } from '../../../components/ui/States.jsx';
import { useFetch } from '../../../hooks/useFetch.js';
import { useAction } from '../shared/useAction.js';

export default function PostsManager() {
  const posts = useFetch(ownerApi.posts, []);
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState('');
  const { run, busy } = useAction();

  async function publish(event) {
    event.preventDefault();
    const body = new FormData();
    body.append('image', file);
    body.append('caption', caption);
    if (await run(() => ownerApi.addPost(body), 'Posted to the home feed')) {
      setFile(null);
      setCaption('');
      posts.reload();
    }
  }

  const remove = async (id) => {
    if (window.confirm('Delete this post?') && await run(() => ownerApi.deletePost(id), 'Post deleted')) posts.reload();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={publish} className="card grid gap-3 p-5 md:grid-cols-[1fr_1fr_auto] md:items-center">
        <ImagePicker label="Choose a photo" file={file} onChange={setFile} />
        <input className="input" aria-label="Caption" placeholder="Write a caption" maxLength={300} value={caption} onChange={(e) => setCaption(e.target.value)} />
        <button className="btn-gold" disabled={!file || busy}>{busy ? 'Posting…' : 'Post'}</button>
      </form>
      {posts.error && <ErrorState message={posts.error} onRetry={posts.reload} />}
      {!posts.data && !posts.error && <Spinner />}
      {posts.data && !posts.data.items.length && <EmptyState title="Share your first dish" />}
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {posts.data?.items.map((p) => (
          <li key={p._id} className="card overflow-hidden">
            <img src={p.image.url} alt={p.caption || 'Post'} className="aspect-square w-full object-cover" />
            <div className="flex items-center justify-between gap-2 p-2">
              <span className="truncate text-xs">{p.caption}</span>
              <button type="button" className="text-xs text-gold" onClick={() => remove(p._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
