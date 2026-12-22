import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { restaurantsApi } from '../../api/restaurants.api.js';
import LoadMore from '../../components/ui/LoadMore.jsx';
import Masonry from '../../components/ui/Masonry.jsx';
import Modal from '../../components/ui/Modal.jsx';
import PhotoTile from '../../components/ui/PhotoTile.jsx';
import { EmptyState } from '../../components/ui/States.jsx';
import { usePaginated } from '../../hooks/usePaginated.js';

export default function PostsTab() {
  const { restaurant } = useOutletContext();
  const posts = usePaginated((page) => restaurantsApi.posts(restaurant.id, page), restaurant.id);
  const [open, setOpen] = useState(null);

  return (
    <>
      <Masonry items={posts.items} getImage={(p) => p.image}
        renderItem={(p) => <PhotoTile key={p._id} image={p.image} alt={p.caption || restaurant.name} onClick={() => setOpen(p)} />} />
      {!posts.isLoading && !posts.error && posts.items.length === 0 && <EmptyState title="No posts yet" />}
      <LoadMore list={posts} />
      {open && (
        <Modal title={restaurant.name} onClose={() => setOpen(null)}>
          <img src={open.image.url} alt={open.caption || restaurant.name} className="max-h-[65vh] w-full rounded-xl object-contain" />
          {open.caption && <p className="mt-3 text-sm">{open.caption}</p>}
        </Modal>
      )}
    </>
  );
}
