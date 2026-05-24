export default function Review({ review }) {
  return (
    <div className="review">
      <h4>{review.user}</h4>
      <p>{review.text}</p>
      <div className="review-rating">Оценка: {review.rating}/5</div>
    </div>
  );
}
