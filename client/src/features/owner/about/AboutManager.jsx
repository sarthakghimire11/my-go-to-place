import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ownerApi } from '../../../api/owner.api.js';
import ImagePicker from '../../../components/ui/ImagePicker.jsx';
import AboutPanel from '../../restaurant/AboutPanel.jsx';
import ProfileForm from './ProfileForm.jsx';
import { useAction } from '../shared/useAction.js';

export default function AboutManager() {
  const { restaurant, reloadProfile } = useOutletContext();
  const [logo, setLogo] = useState(null);
  const { run, busy } = useAction();

  async function saveLogo() {
    const body = new FormData();
    body.append('logo', logo);
    if (await run(() => ownerApi.saveLogo(body), 'Picture updated')) {
      setLogo(null);
      reloadProfile();
    }
  }

  return (
    <div className="space-y-6">
      <div className="card flex flex-wrap items-center gap-4 p-5">
        <img src={restaurant.logo?.url} alt="Current profile" className="h-20 w-20 rounded-full border border-gold object-cover" />
        <div className="min-w-60 flex-1"><ImagePicker label="Change profile picture" file={logo} onChange={setLogo} /></div>
        {logo && <button type="button" className="btn-gold" onClick={saveLogo} disabled={busy}>Upload</button>}
      </div>
      <ProfileForm restaurant={restaurant} onSaved={reloadProfile} />
      <h2 className="text-3xl">How customers see it</h2>
      <AboutPanel restaurant={restaurant} />
    </div>
  );
}
