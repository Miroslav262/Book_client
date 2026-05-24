import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../css/BuyPage.css";
import byn from "../resources/images/byn.png";

export default function BuyPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`http://localhost:3000/books/${id}`)
      .then(res => res.json())
      .then(data => {
        setBook(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2 className="buy-loading">Загрузка...</h2>;

  if (!book) {
    return (
      <div className="buy-page">
        <h2>Книга не найдена</h2>
        <Link to="/" className="btn">На главную</Link>
      </div>
    );
  }

  const confirmBuy = async () => {
    const res = await fetch(`http://localhost:3000/books/${id}/buy`, {
      method: "POST",
      headers: {
        "X-User-Id": userId
      }
    });

    if (res.ok) {
      setStatus("success");
      setTimeout(() => navigate(`/`), 1500);
    } else {
      setStatus("error");
    }
  };

  return (
    <div className="buy-page">
      <div className="buy-card">

        <h1>Покупка книги</h1>

        <div className="buy-book-info">
          <img
            className="buy-img"
            src={`http://localhost:3000/books/${book.id}/image`}
            alt={book.title}
          />

          <div className="buy-details">
            <h2>{book.title}</h2>
            <p className="author">{book.author}</p>

            <p className="price">
              Цена: {book.price}
              <img src={byn} alt="BYN" style={{ width: "12px", marginLeft: "4px" }} />
            </p>
          </div>
        </div>

        {status === "success" && (
          <p className="success-msg">Покупка успешно завершена!</p>
        )}

        {status === "error" && (
          <p className="error-msg">Ошибка при покупке</p>
        )}

        <div className="buy-actions">
          <button className="btn buy-btn" onClick={confirmBuy}>
            Подтвердить покупку
          </button>

          <Link to={`/book/${id}`} className="btn back-btn">
            Назад
          </Link>
        </div>

      </div>
    </div>
  );
}
