import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import default_avatar from "../resources/images/default_avatar.png";

export default function QuotesSection({
  quotes,
  newQuote,
  setNewQuote,
  submitQuote,
  userId
}) {
  const navigate = useNavigate();

  const [users, setUsers] = useState({});
  const [localQuotes, setLocalQuotes] = useState(quotes);

  useEffect(() => {
    setLocalQuotes(quotes);
  }, [quotes]);

  useEffect(() => {
    async function loadUsers() {
      const uniqueIds = [...new Set(localQuotes.map(q => q.userId))];

      const userMap = {};
      for (const uid of uniqueIds) {
        try {
          const res = await fetch(`http://localhost:3000/users/${uid}`);
          const data = await res.json();
          userMap[uid] = data;
        } catch {
          userMap[uid] = null;
        }
      }

      setUsers(userMap);
    }

    if (localQuotes.length > 0) loadUsers();
  }, [localQuotes]);

  const like = async (quoteId, bookId) => {
    if (!userId) return; // защита

    const res = await fetch(
      `http://localhost:3000/books/${bookId}/quotes/${quoteId}/like`,
      {
        method: "POST",
        headers: { "X-User-Id": userId }
      }
    );

    if (res.ok) {
      const updated = await res.json();
      setLocalQuotes(prev =>
        prev.map(q => q.id === quoteId ? updated : q)
      );
    }
  };

  const dislike = async (quoteId, bookId) => {
    if (!userId) return; // защита

    const res = await fetch(
      `http://localhost:3000/books/${bookId}/quotes/${quoteId}/dislike`,
      {
        method: "POST",
        headers: { "X-User-Id": userId }
      }
    );

    if (res.ok) {
      const updated = await res.json();
      setLocalQuotes(prev =>
        prev.map(q => q.id === quoteId ? updated : q)
      );
    }
  };

  return (
    <div className="book-column">
      <h2>Цитаты</h2>

      {userId && (
        <div className="quote-form">
          <textarea
            placeholder="Добавить цитату"
            value={newQuote}
            onChange={(e) => setNewQuote(e.target.value)}
          />
          <button className="btn" onClick={submitQuote}>Добавить цитату</button>
        </div>
      )}

      {localQuotes.length > 0 ? (
        <ul className="quotes-list">
          {localQuotes.map(q => {
            const date = q.createdAt
              ? new Date(q.createdAt).toLocaleDateString("ru-RU")
              : "—";

            const user = users[q.userId];
            const username = user?.username || `Пользователь #${q.userId}`;

            const isLiked = q.likedBy?.includes(Number(userId));
            const isDisliked = q.dislikedBy?.includes(Number(userId));

            return (
              <li className="quote-item" key={q.id}>

                <div className="quote-left">
                  <img
                    className="quote-avatar"
                    src={`http://localhost:3000/avatars/${q.userId}`}
                    alt="avatar"
                    onClick={() => navigate(`/profile/${q.userId}`)}
                  />

                  <span
                    className="quote-username"
                    onClick={() => navigate(`/profile/${q.userId}`)} 
                  >
                    {username}
                  </span>
                </div>

                <div className="quote-content">
                  <p className="quote-text">"{q.text}"</p>

                  <div className="quote-meta">
                    <span className="quote-date">{date}</span>

                    <div className="quote-likes">
                      <button
                        className={`like-btn ${isLiked ? "active" : ""} ${!userId ? "disabled-like" : ""}`}
                        disabled={!userId}
                        onClick={() => userId && like(q.id, q.bookId)}
                      >
                        👍 {q.likes}
                      </button>

                      <button
                        className={`dislike-btn ${isDisliked ? "active" : ""} ${!userId ? "disabled-like" : ""}`}
                        disabled={!userId}
                        onClick={() => userId && dislike(q.id, q.bookId)}
                      >
                        👎 {q.dislikes}
                      </button>
                    </div>
                  </div>
                </div>

              </li>
            );
          })}
        </ul>
      ) : (
        <p>Пока нет цитат</p>
      )}
    </div>
  );
}
