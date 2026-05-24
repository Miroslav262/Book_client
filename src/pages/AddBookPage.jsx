import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/AddBookPage.css";

export default function AddBookPage() {
  const navigate = useNavigate();
  const userId = Number(localStorage.getItem("userId"));

  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    condition: "USED",
    description: "",
    price: "",
    photo: ""
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    const res = await fetch("http://localhost:3000/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        ownerId: userId,
        exchangeAvailable: false,
        inCatalog: false
      })
    });

    if (res.ok) {
      alert("Книга добавлена в вашу библиотеку!");
      navigate("/mylibrary");
    }
  };

  return (
    <div className="add-book-page">
      <h1>Добавить книгу</h1>

      <div className="add-book-form">
        <input name="title" placeholder="Название" onChange={update} />
        <input name="author" placeholder="Автор" onChange={update} />
        <input name="genre" placeholder="Жанр" onChange={update} />

        <select name="condition" onChange={update}>
          <option value="USED">Б/У</option>
          <option value="NEW">Новая</option>
        </select>

        <input name="price" placeholder="Цена" type="number" onChange={update} />
        <input name="photo" placeholder="URL фото" onChange={update} />

        <textarea
          name="description"
          placeholder="Описание"
          onChange={update}
        />

        <button className="btn" onClick={submit}>Добавить</button>
      </div>
    </div>
  );
}
