import { useAuth } from "./useAuth";

export default function Logout() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <button onClick={logout}>
      Logout ({user.name})
    </button>
  );
}

