import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../css/ExchangePage.css";

export default function ExchangePage() {
  const userId = Number(localStorage.getItem("userId"));
  const [requests, setRequests] = useState([]);
  const [books, setBooks] = useState({});

  useEffect(() => {
    fetch(`http://localhost:3000/exchange/${userId}`)
      .then(res => res.json())
      .then(async data => {
        setRequests(data);

        const ids = new Set();
        data.forEach(r => {
          ids.add(r.ownerBookId);
          ids.add(r.requesterBookId);
        });

        const bookMap = {};
        for (let id of ids) {
          const res = await fetch(`http://localhost:3000/books/${id}`);
          const book = await res.json();
          bookMap[id] = book;
        }

        setBooks(bookMap);
      });
  }, [userId]);

  const accept = async (id) => {
    await fetch(`http://localhost:3000/exchange/${id}/accept`, {
      method: "POST",
      headers: {
        "X-User-Id": userId
      }
    });

    setRequests(req => req.filter(r => r.id !== id));

    localStorage.setItem("libraryUpdated", Date.now());
  };

  const reject = async (id) => {
    await fetch(`http://localhost:3000/exchange/${id}/reject`, {
      method: "POST",
      headers: {
        "X-User-Id": userId
      }
    });

    setRequests(req => req.filter(r => r.id !== id));

    localStorage.setItem("libraryUpdated", Date.now());
  };

  return (
    <div className="exchange-page">
      <h1>Предложения обмена</h1>

      {requests.length === 0 && <p>Нет активных предложений</p>}

      {requests.map(r => {
        const requestedBook = books[r.ownerBookId];
        const offeredBook = books[r.requesterBookId];

        const isOwner = userId === r.ownerId;
        const isRequester = userId === r.requesterId;

        return (
          <div key={r.id} className="exchange-card">
            {isOwner && <p><b>Вам предлагают обмен:</b></p>}
            {isRequester && <p><b>Вы отправили предложение обмена:</b></p>}

            <p>
              Ваша книга:{" "}
              {requestedBook ? (
                <Link to={`/book/${requestedBook.id}`}>{requestedBook.title}</Link>
              ) : "Загрузка..."}
            </p>

            <p>
              На книгу:{" "}
              {offeredBook ? (
                <Link to={`/book/${offeredBook.id}`}>{offeredBook.title}</Link>
              ) : "Загрузка..."}
            </p>

            <div className="exchange-buttons">
              {isOwner && (
                <>
                  <button className="btn accept-btn" onClick={() => accept(r.id)}>
                    Принять
                  </button>
                  <button className="btn reject-btn" onClick={() => reject(r.id)}>
                    Отклонить
                  </button>
                </>
              )}

              {isRequester && (
                <button className="btn reject-btn" onClick={() => reject(r.id)}>
                  Отозвать
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
