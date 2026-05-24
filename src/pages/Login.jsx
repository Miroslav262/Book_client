import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthPage from "./AuthPage";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState(null);

  const submit = async e => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    if (!res.ok) {
      setError("Неверный email или пароль");
      return;
    }

    const data = await res.json();

    localStorage.setItem("userId", data.id);

    navigate(`/profile/${data.id}`);

    window.location.reload();
  };

  return (
    <AuthPage
      title="Вход"
      subtitle="Нет аккаунта?"
      link="/register"
      linkText="Зарегистрироваться"
    >
      {error && <div className="auth-error">{error}</div>}

      <form onSubmit={submit} className="auth-form">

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

        <button type="submit">Войти</button>
      </form>
    </AuthPage>
  );
}
