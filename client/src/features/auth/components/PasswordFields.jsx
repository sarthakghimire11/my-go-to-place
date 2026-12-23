import Field from '../../../components/ui/Field.jsx';
import PasswordStrength from './PasswordStrength.jsx';

export default function PasswordFields({ form }) {
  return (
    <div className="space-y-3">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Password" type="password" autoComplete="new-password" maxLength={72} {...form.bind('password')} />
        <Field label="Confirm password" type="password" autoComplete="new-password" maxLength={72} {...form.bind('confirmPassword')} />
      </div>
      <PasswordStrength value={form.values.password} />
    </div>
  );
}
