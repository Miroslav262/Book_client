import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../css/Profile.css";
import default_avatar from "../resources/images/default_avatar.png";

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const currentUserId = localStorage.getItem("userId");

  if (!id) {
    return (
      <div className="profile-page">
        <h2>Вы не авторизованы</h2>
        <Link to="/login" className="btn">Войти</Link>
      </div>
    );
  }

  useEffect(() => {
    fetch(`http://localhost:3000/users/${id}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <h2 className="profile-loading">Загрузка...</h2>;

  if (!user) {
    localStorage.removeItem("userId");
    return (
      <div className="profile-page">
        <h2>Пользователь не найден</h2>
        <Link to="/" className="btn">На главную</Link>
      </div>
    );
  }

  const logout = () => {
    localStorage.removeItem("userId");
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-avatar">
          <img
            src={`http://localhost:3000/avatars/${user.id}`}
            alt="avatar"
            onError={(e) => { e.target.src = default_avatar; }}
          />
        </div>

        <h1>{user.username}</h1>

        <p className="profile-email">{user.email}</p>

        <p className="profile-bio">
          {user.bio ? user.bio : "Описание профиля пока не заполнено"}
        </p>

        {currentUserId === id && (
          <>
            <Link to={`/settings/${id}`} className="btn">
              Настройки профиля
            </Link>

            <br />

            <button className="logout-btn" onClick={logout}>
              Выйти
            </button>
          </>
        )}

      </div>
    </div>
  );
}
