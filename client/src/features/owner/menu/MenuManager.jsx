import { useState } from 'react';
import { ownerApi } from '../../../api/owner.api.js';
import Modal from '../../../components/ui/Modal.jsx';
import Spinner from '../../../components/ui/Spinner.jsx';
import { ErrorState } from '../../../components/ui/States.jsx';
import { useFetch } from '../../../hooks/useFetch.js';
import MenuBook from '../../restaurant/MenuBook.jsx';
import DishForm from './DishForm.jsx';
import { useAction } from '../shared/useAction.js';

export default function MenuManager() {
  const menu = useFetch(ownerApi.menu, []);
  const [editing, setEditing] = useState(null); // null = closed, {} = new dish
  const { run } = useAction();

  const remove = async (dish) => {
    if (window.confirm(`Delete ${dish.name}?`) && await run(() => ownerApi.deleteDish(dish._id), 'Dish deleted')) menu.reload();
  };

  if (menu.error) return <ErrorState message={menu.error} onRetry={menu.reload} />;
  if (!menu.data) return <Spinner />;

  return (
    <div className="space-y-4">
      <button type="button" className="btn-gold" onClick={() => setEditing({})}>Add dish</button>
      <MenuBook items={menu.data.items} renderActions={(dish) => (
        <div className="mt-1 flex gap-3 text-xs text-gold">
          <button type="button" onClick={() => setEditing(dish)}>Edit</button>
          <button type="button" onClick={() => remove(dish)}>Delete</button>
        </div>
      )} />
      {editing && (
        <Modal title={editing._id ? 'Edit dish' : 'New dish'} onClose={() => setEditing(null)}>
          <DishForm dish={editing._id ? editing : null} onSaved={() => { setEditing(null); menu.reload(); }} />
        </Modal>
      )}
    </div>
  );
}
