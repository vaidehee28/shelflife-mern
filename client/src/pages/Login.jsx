import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

const fields = [
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
];

export default function Login() {
  const { login } = useAuth();
  return (
    <AuthForm
      key="login"
      title="Log in to your pantry"
      fields={fields}
      action="Log in"
      onSubmit={login}
      footer={{ text: 'New here?', link: 'Create an account', to: '/register' }}
    />
  );
}
