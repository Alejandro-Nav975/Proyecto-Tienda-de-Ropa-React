
import LoginForm from "../Components/forms/LoginForm";
import useAuth from "../features/useAuth";

export default function LoginPage() {
  const { login, user } = useAuth();

  if (user) {
    return (
      <div className="p-6 text-center">
        <p className="text-lg">
          Ya has iniciado sesión como <strong>{user.name}</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <LoginForm onLogin={login} />
    </div>
  );
}

