
import { useAuth } from "../features/auth/useAuth";
import { useNavigate } from "react-router-dom";
import LoginForm from "../Components/forms/LoginForm";
import Modal from "../Components/Modal";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (nombre, email) => {
    login({
      name: nombre,
      email,
      role: "admin"
    });

    navigate("/");
  };

  const handleClose = () => {
    navigate("/");
  };

  return (
    <div className="login-page">
      <Modal onClose={handleClose}>
        <LoginForm onLogin={handleLogin} />
      </Modal>
    </div>
  );
}

