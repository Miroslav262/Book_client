import { Link } from "react-router-dom";

export default function UserCard({ book }) {
  return (
    <div className="user-book-card">
      <img src={book.image} alt={book.title} />

      <h3>{book.title}</h3>
      <p>{book.author}</p>

      <Link to={`/book/${book.id}`}>Открыть</Link>
    </div>
  );
}
