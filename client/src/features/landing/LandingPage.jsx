import Spinner from '../../components/ui/Spinner.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import GuestLanding from './GuestLanding.jsx';
import WelcomePage from './WelcomePage.jsx';

export default function LandingPage() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <Spinner />;
  return user ? <WelcomePage /> : <GuestLanding />;
}
