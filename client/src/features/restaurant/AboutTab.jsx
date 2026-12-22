import { useOutletContext } from 'react-router-dom';
import AboutPanel from './AboutPanel.jsx';

export default function AboutTab() {
  return <AboutPanel restaurant={useOutletContext().restaurant} />;
}
