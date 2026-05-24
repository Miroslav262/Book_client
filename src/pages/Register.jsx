import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthPage from "./AuthPage";

export default function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState(null);

  const submit = async e => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, password })
    });

    if (!res.ok) {
      setError("Ошибка регистрации");
      return;
    }

    const data = await res.json();
    localStorage.setItem("userId", data.id);

    navigate(`/profile/${data.id}`);
  };

  return (
    <AuthPage
      title="Регистрация"
      subtitle="Уже есть аккаунт?"
      link="/login"
      linkText="Войти"
    >
      {error && <div className="auth-error">{error}</div>}

      <form onSubmit={submit} className="auth-form">

        <input
          type="text"
          placeholder="Имя пользователя"
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit">Создать аккаунт</button>
      </form>
    </AuthPage>
  );
}
