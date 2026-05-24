export default function Quote({ quote }) {
  return (
    <div className="quote">
      <p>“{quote.text}”</p>
      <span className="quote-user">— {quote.user}</span>
    </div>
  );
}
