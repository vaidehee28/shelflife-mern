import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', maxLength: 60 },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password (at least 8 characters)', type: 'password', autoComplete: 'new-password', minLength: 8, maxLength: 72 },
];

export default function Register() {
  const { register } = useAuth();
  return (
    <AuthForm
      key="register"
      title="Create your account"
      fields={fields}
      action="Create account"
      onSubmit={register}
      footer={{ text: 'Already have an account?', link: 'Log in', to: '/login' }}
    />
  );
}
