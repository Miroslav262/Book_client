import { useEffect, useState } from "react";
import "../css/MyLibrary.css";
import { useNavigate } from "react-router-dom";




export default function MyLibrary() {
  const navigate = useNavigate();
  const userId = Number(localStorage.getItem("userId"));
  const [books, setBooks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [error, setError] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);


  const [showAuthModal, setShowAuthModal] = useState(false);

  
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    condition: "USED",
    description: "",
    price: ""
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/users/${userId}/books`)
      .then(res => res.json())
      .then(data => setBooks(data));
  }, [userId]);

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = (e) => {
    const f = e.target.files[0];
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const validate = () => {
  if (!form.title?.trim()) return "Введите название";
  if (!form.author?.trim()) return "Введите автора";
  if (!form.genre) return "Выберите жанр";
  if (!form.price || Number(form.price) <= 0) return "Цена должна быть больше 0";
  if (!editingBook && !file) return "Загрузите фото";
  return "";
};


  const resetForm = () => {
    setForm({
      title: "",
      author: "",
      genre: "",
      condition: "USED",
      description: "",
      price: ""
    });
    setFile(null);
    setPreview(null);
    setEditingBook(null);
    setError("");
  };

  const addOrUpdateBook = async () => {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }

    if (editingBook) {
      await fetch(`http://localhost:3000/books/${editingBook.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-User-Id": userId
        },
        body: JSON.stringify({
          title: form.title,
          author: form.author,
          genre: form.genre,
          condition: form.condition,
          price: Number(form.price),
          exchangeAvailable: editingBook.exchangeAvailable ?? false,
          photos: editingBook.photos ?? [],
          description: form.description
        })
      });



      if (file) {
        const fd = new FormData();
        fd.append("file", file);
        await fetch(`http://localhost:3000/books/${editingBook.id}/image`, {
          method: "POST",
          body: fd
        });
      }

      setBooks(prev =>
        prev.map(b => (b.id === editingBook.id ? { ...b, ...form } : b))
      );
    } else {
      const res = await fetch("http://localhost:3000/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-User-Id": userId
        },
        body: JSON.stringify({
          title: form.title,
          author: form.author,
          genre: form.genre,
          condition: form.condition,
          price: Number(form.price),
          exchangeAvailable: false,
          photos: [],
          description: form.description
        })
      });



      const newBook = await res.json();

      if (file) {
        const fd = new FormData();
        fd.append("file", file);
        await fetch(`http://localhost:3000/books/${newBook.id}/image`, {
          method: "POST",
          body: fd
        });
      }

      setBooks(prev => [...prev, newBook]);
    }

    setShowForm(false);
    resetForm();
  };

  const editBook = (book) => {
    setEditingBook(book);
    setForm({
      title: book.title ?? "",
      author: book.author ?? "",
      genre: book.genre ?? "",
      condition: book.condition ?? "USED",
      description: book.description ?? "",
      price: book.price ?? ""
    });
    setPreview(`http://localhost:3000/books/${book.id}/image`);
    setShowForm(true);
  };


  const deleteBook = async (id) => {
      await fetch(`http://localhost:3000/books/${id}`, {
        method: "DELETE",
        headers: { "X-User-Id": userId }
      });

      setBooks(prev => prev.filter(b => b.id !== id));
    };


  const publish = async (id) => {
    await fetch(`http://localhost:3000/books/${id}/publish`, {
      method: "POST",
      headers: { "X-User-Id": userId }
    });

    setBooks(b => b.map(book =>
      book.id === id ? { ...book, inCatalog: true } : book
    ));
  };

return (
  <div className="my-library">
    <h1>Моя библиотека</h1>

    <div className="header-actions">
      <button
        className="btn"
        onClick={() => {
          if (!userId) {
            setShowAuthModal(true);
            return;
          }
          resetForm();
          setShowForm(!showForm);
        }}
      >
        {showForm ? "Закрыть" : "Добавить книгу"}
      </button>
    </div>

    {showForm && userId && (
      <div className="add-book-form">
        {error && <p className="error">{error}</p>}

        <input name="title" placeholder="Название" onChange={update} value={form.title} />
        <input name="author" placeholder="Автор" onChange={update} value={form.author} />

        <select name="genre" onChange={update} value={form.genre}>
          <option value="">Выберите жанр</option>
          <option value="Фантастика">Фантастика</option>
          <option value="Роман">Роман</option>
          <option value="Детектив">Детектив</option>
          <option value="Другое">Другое</option>
        </select>

        <select name="condition" onChange={update} value={form.condition}>
          <option value="USED">Б/У</option>
          <option value="NEW">Новая</option>
        </select>

        <input name="price" placeholder="Цена" type="number" onChange={update} value={form.price} />

        <textarea
          name="description"
          placeholder="Описание"
          onChange={update}
          value={form.description}
        />

        <div className="file-upload">
          <button
            type="button"
            className="upload-btn"
            onClick={() => document.getElementById("fileInput").click()}
          >
            {editingBook ? "Заменить фото" : "Загрузить фото"}
          </button>

          <input
            id="fileInput"
            type="file"
            accept="image/*"
            onChange={handleFile}
            style={{ display: "none" }}
          />

          {preview && <img src={preview} alt="preview" className="preview-img" />}
        </div>

        <button className="btn" onClick={addOrUpdateBook}>
          {editingBook ? "Сохранить изменения" : "Добавить"}
        </button>
      </div>
    )}

    {books.length === 0 && <p>У вас пока нет книг</p>}

    <div className="library-grid">
      {books.map(b => (
        <div key={b.id} className="library-card">
          <img src={`http://localhost:3000/books/${b.id}/image`} alt="" />

          <h3>{b.title}</h3>
          <p>{b.author}</p>

          <div className="card-actions">
            <button className="btn small" onClick={() => editBook(b)}>
              Редактировать
            </button>

            <button className="btn small red" onClick={() => setConfirmDeleteId(b.id)}>
              Удалить
            </button>

          </div>

          {!b.inCatalog && (
            <button className="btn" onClick={() => publish(b.id)}>
              Выставить в каталог
            </button>
          )}

          {b.inCatalog && <p className="published-tag">В каталоге</p>}
        </div>
      ))}
    </div>

    {showAuthModal && (
      <div className="modal-overlay">
        <div className="modal-window">

          <h2>Требуется авторизация</h2>
          <p>Чтобы добавить книгу, войдите в аккаунт или зарегистрируйтесь.</p>

          <div className="modal-actions">
            <button className="btn" onClick={() => navigate("/login")}>
              Войти
            </button>

            <button className="btn back-btn" onClick={() => setShowAuthModal(false)}>
              Закрыть
            </button>
          </div>

        </div>
      </div>
    )}

    {confirmDeleteId && (
      <div className="modal-overlay">
        <div className="modal-window">
          <h2>Удалить книгу?</h2>
          <p>Это действие нельзя отменить.</p>

          <div className="modal-actions">
            <button
              className="btn red"
              onClick={async () => {
                await deleteBook(confirmDeleteId);
                setConfirmDeleteId(null);
              }}
            >
              Удалить
            </button>

            <button
              className="btn back-btn"
              onClick={() => setConfirmDeleteId(null)}
            >
              Отмена
            </button>
          </div>
        </div>
      </div>
    )}


  </div>
);

}
