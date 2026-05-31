export default function QuotesSection({
  quotes,
  newQuote,
  setNewQuote,
  submitQuote,
  userId
}) {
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

      {quotes.length > 0 ? (
        <ul className="quotes-list">
          {quotes.map(q => (
            <li className="li_field" key={q.id}>
              "{q.text}"
            </li>
          ))}
        </ul>
      ) : (
        <p>Пока нет цитат</p>
      )}
    </div>
  );
}
