import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import default_avatar from "../resources/images/default_avatar.png";
import "../css/Settings.css";

export default function Settings() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const [username, setUsername] = useState("");
  const [email, setEmail]       = useState("");
  const [bio, setBio]           = useState("");

  const [avatarFile, setAvatarFile] = useState(null);
  const [preview, setPreview]       = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/users/${id}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setUsername(data.username);
        setEmail(data.email);
        setBio(data.bio || "");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2 className="settings-loading">Загрузка...</h2>;

  const onAvatarChange = e => {
    const file = e.target.files[0];
    setAvatarFile(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const save = async () => {
    await fetch(`http://localhost:3000/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "X-User-Id": localStorage.getItem("userId")
      },
      body: JSON.stringify({ username, email, bio })
    });


    if (avatarFile) {
      const form = new FormData();
      form.append("file", avatarFile);

      await fetch(`http://localhost:3000/avatars/${id}`, {
        method: "POST",
        headers: {
          "X-User-Id": localStorage.getItem("userId")
        },
        body: form
      });

    }

    navigate(`/profile/${id}`);
    window.location.reload();
  };

  return (
    <div className="settings-page">
      <div className="settings-card">

        <h1>Редактирование профиля</h1>

        <div className="settings-avatar">
          <img
            src={preview || `http://localhost:3000/avatars/${id}`}
            alt="avatar"
            onError={(e) => { e.target.src = default_avatar; }}
          />
        </div>


        <label className="file-label" htmlFor="avatarInput">
          Выберите файл
        </label>

        <input
          id="avatarInput"
          type="file"
          accept="image/*"
          className="file-input"
          onChange={onAvatarChange}
        />
        <br />

        <label>Имя пользователя</label>
        <input
          value={username}
          onChange={e => setUsername(e.target.value)}
        />

        <label>Email</label>
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <label>О себе</label>
        <textarea
          value={bio}
          onChange={e => setBio(e.target.value)}
        />

        <button className="btn save-btn" onClick={save}>
          Сохранить
        </button>
        <br />

        <Link to={`/profile/${id}`} className="btn back-btn">
          Назад
        </Link>

      </div>
    </div>
  );
}
