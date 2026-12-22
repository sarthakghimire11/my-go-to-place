import Field from '../../components/ui/Field.jsx';

export default function PasswordFields({ form }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required
        hint="8+ characters with upper, lower and a number" {...form.bind('password')} />
      <Field label="Confirm password" type="password" autoComplete="new-password" required {...form.bind('confirmPassword')} />
    </div>
  );
}
