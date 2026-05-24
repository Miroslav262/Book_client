import { Link } from "react-router-dom";
import byn from "../resources/images/byn.png";
import "../css/App.css";

export default function BookCard({ book }) {
  const userId = localStorage.getItem("userId");
  const isOwner = userId && String(book.ownerId) === String(userId);

  return (
    <div className="book-card">
      <img
        className="book-card-img"
        src={`http://localhost:3000/books/${book.id}/image`}
        alt={book.title}
      />

      <h3>{book.title}</h3>
      <p className="author">{book.author}</p>

      <p className="price">
        {book.price + " "}
        <img
          src={byn}
          alt="BYN"
          style={{ width: "12px", height: "12px" }}
        />
      </p>

      {isOwner && (
        <p className="owner-tag">Это ваша книга</p>
      )}

      <Link className="details-btn" to={`/book/${book.id}`}>
        Подробнее
      </Link>
    </div>
  );
}
