export default function ExchangeRequest({ exchange, onAccept, onReject, onComplete }) {
  return (
    <div key={r.id} className="exchange-card">
      <p><b>Вам предлагают обмен:</b></p>

      <p>Ваша книга: {requestedBook ? requestedBook.title : "Загрузка..."}</p>
      <p>На книгу: {offeredBook ? offeredBook.title : "Загрузка..."}</p>

      <div className="exchange-buttons">
        <button className="btn accept-btn" onClick={() => accept(r.id)}>Принять</button>
        <button className="btn reject-btn" onClick={() => reject(r.id)}>Отклонить</button>
      </div>
    </div>

  );
}
