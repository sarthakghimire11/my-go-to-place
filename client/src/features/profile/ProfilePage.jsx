import { useAuth } from '../../context/AuthContext.jsx';
import AccountForm from './AccountForm.jsx';
import MyReservations from './MyReservations.jsx';
import PasswordForm from './PasswordForm.jsx';

export default function ProfilePage() {
  const { user } = useAuth();
  return (
    <div className="space-y-6">
      <h1 className="text-4xl">My profile</h1>
      <div className="grid items-start gap-4 lg:grid-cols-2"><AccountForm /><PasswordForm /></div>
      {user.role === 'customer' && (
        <section><h2 className="mb-3 text-3xl">My reservations</h2><MyReservations /></section>
      )}
    </div>
  );
}
