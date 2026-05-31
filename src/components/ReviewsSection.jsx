import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import default_avatar from "../resources/images/default_avatar.png";

export default function ReviewsSection({
  reviews,
  newReview,
  setNewReview,
  userId
}) {
  const navigate = useNavigate();
  const { id: bookId } = useParams();

  const [localReviews, setLocalReviews] = useState(reviews);

  useEffect(() => {
    setLocalReviews(reviews);
  }, [reviews]);

  const [users, setUsers] = useState({});
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    async function loadUsers() {
      const uniqueIds = [...new Set(localReviews.map(r => r.userId))];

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

    if (localReviews.length > 0) loadUsers();
  }, [localReviews]);

  async function submitReview() {
    const res = await fetch(`http://localhost:3000/books/${bookId}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-User-Id": userId
      },
      body: JSON.stringify({
        rating: rating,
        text: newReview
      })
    });

    if (!res.ok) {
      console.error("Ошибка:", await res.text());
      return;
    }

    const created = await res.json();

    setLocalReviews(prev => [...prev, created]);

    setRating(0);
    setNewReview("");
  }

  async function likeReview(reviewId) {
    if (!userId) return;

    const res = await fetch(
      `http://localhost:3000/books/${bookId}/reviews/${reviewId}/like`,
      {
        method: "POST",
        headers: { "X-User-Id": userId }
      }
    );

    if (!res.ok) {
      console.error("Ошибка лайка:", await res.text());
      return;
    }

    const updated = await res.json();

    setLocalReviews(prev =>
      prev.map(r => (r.id === reviewId ? updated : r))
    );
  }

  async function dislikeReview(reviewId) {
    if (!userId) return;

    const res = await fetch(
      `http://localhost:3000/books/${bookId}/reviews/${reviewId}/dislike`,
      {
        method: "POST",
        headers: { "X-User-Id": userId }
      }
    );

    if (!res.ok) {
      console.error("Ошибка дизлайка:", await res.text());
      return;
    }

    const updated = await res.json();

    setLocalReviews(prev =>
      prev.map(r => (r.id === reviewId ? updated : r))
    );
  }

  const renderStars = (value, clickable, onClick, hoverValue = 0) => {
    return (
      <div className="stars">
        {[...Array(10)].map((_, i) => {
          const index = i + 1;

          const isActive = hoverValue > 0
            ? index <= hoverValue
            : index <= value;

          return (
            <span
              key={index}
              className={`star ${isActive ? "active" : ""} ${clickable ? "clickable" : ""}`}
              onClick={() => {
                if (!clickable || !onClick) return;

                if (index === value) onClick(0);
                else onClick(index);

                setHoverRating(0);
              }}
              onMouseEnter={() => clickable && setHoverRating(index)}
              onMouseLeave={() => clickable && setHoverRating(0)}
            >
              ★
            </span>
          );
        })}
      </div>
    );
  };

  return (
    <div className="book-column">
      <h2>Рецензии</h2>

      {userId && (
        <div className="review-form">
          <label>Ваша оценка:</label>

          {renderStars(rating, true, setRating, hoverRating)}

          <textarea
            placeholder="Написать рецензию"
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
          />

          <button className="btn" onClick={submitReview}>
            Добавить рецензию
          </button>
        </div>
      )}

      {localReviews.length > 0 ? (
        <ul className="reviews-list">
          {localReviews.map(r => {
            const user = users[r.userId];
            const username = user?.username || `Пользователь #${r.userId}`;

            const isLiked = r.likedBy?.includes(Number(userId));
            const isDisliked = r.dislikedBy?.includes(Number(userId));

            return (
                <li className="review-item" key={r.id}>
                <div className="review-left">
                    <img
                    className="review-avatar"
                    src={`http://localhost:3000/avatars/${r.userId}`}
                    alt="avatar"
                    onError={(e) => { e.target.src = default_avatar; }}
                    onClick={() => navigate(`/profile/${r.userId}`)}
                    />

                    <span
                    className="review-username"
                    onClick={() => navigate(`/profile/${r.userId}`)}
                    >
                    {username}
                    </span>
                </div>

                <div className="review-content">
                    {renderStars(r.rating, false)}

                    <p className="review-text">{r.text}</p>

                    <div className="review-meta">
                    <span className="review-date">
                        {r.createdAt
                        ? new Date(r.createdAt).toLocaleDateString("ru-RU")
                        : "Дата неизвестна"}
                    </span>

                    <div className="review-likes">
                        <button
                        className={`like-btn ${isLiked ? "active" : ""} ${!userId ? "disabled-like" : ""}`}
                        disabled={!userId}
                        onClick={() => userId && likeReview(r.id)}
                        >
                        👍 {r.likes}
                        </button>

                        <button
                        className={`dislike-btn ${isDisliked ? "active" : ""} ${!userId ? "disabled-like" : ""}`}
                        disabled={!userId}
                        onClick={() => userId && dislikeReview(r.id)}
                        >
                        👎 {r.dislikes}
                        </button>
                    </div>
                    </div>
                </div>
                </li>
            );
            })}

        </ul>
      ) : (
        <p>Пока нет рецензий</p>
      )}
    </div>
  );
}
