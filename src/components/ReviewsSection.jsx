export default function ReviewsSection({
  reviews,
  newReview,
  setNewReview,
  submitReview,
  userId
}) {
  return (
    <div className="book-column">
      <h2>Рецензии</h2>

      {userId && (
        <div className="review-form">
          <textarea
            placeholder="Написать рецензию"
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
          />
          <button className="btn" onClick={submitReview}>Добавить рецензию</button>
        </div>
      )}

      {reviews.length > 0 ? (
        <ul className="reviews-list">
          {reviews.map(r => (
            <li className="li_field" key={r.id}>
              {r.text}
            </li>
          ))}
        </ul>
      ) : (
        <p>Пока нет рецензий</p>
      )}
    </div>
  );
}
