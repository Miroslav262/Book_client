import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import "../css/BookPage.css";
import byn from "../resources/images/byn.png";
import BookExtras from "../components/BookExtras";


export default function BookPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  const [quotes, setQuotes] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [newQuote, setNewQuote] = useState("");
  const [newReview, setNewReview] = useState("");

  const [showExchangeModal, setShowExchangeModal] = useState(false);
  const [myBooks, setMyBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);

  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);



  const userId = localStorage.getItem("userId");

  useEffect(() => {
    fetch(`http://localhost:3000/books/${id}`)
      .then(res => res.json())
      .then(data => {
        setBook(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    fetch(`http://localhost:3000/books/${id}/quotes`)
      .then(res => res.json())
      .then(setQuotes)
      .catch(() => setQuotes([]));
  }, [id]);

  useEffect(() => {
    fetch(`http://localhost:3000/books/${id}/reviews`)
      .then(res => res.json())
      .then(setReviews)
      .catch(() => setReviews([]));
  }, [id]);

  if (loading) return <h2 className="book-loading">Загрузка...</h2>;

  if (!book) {
    return (
      <div className="book-page">
        <h2>Книга не найдена</h2>
        <Link to="/" className="btn">На главную</Link>
      </div>
    );
  }

  const isOwner = userId && String(book.ownerId) === String(userId);

  const openExchangeModal = async () => {
    try {
      const res = await fetch(`http://localhost:3000/users/${userId}/books`);
      const data = await res.json();

      setMyBooks(Array.isArray(data) ? data : []);
      setShowExchangeModal(true);
    } catch {
      setMyBooks([]);
      setShowExchangeModal(true);
    }
  };

  const sendExchangeRequest = async () => {
    const res = await fetch("http://localhost:3000/exchange/request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-User-Id": userId
      },
      body: JSON.stringify({
        fromUserId: userId,
        toUserId: book.ownerId,
        offeredBookId: selectedBook,
        requestedBookId: book.id
      })
    });

    if (res.ok) {
      setShowExchangeModal(false);
      setShowSuccessModal(true);
    } else {
      setShowErrorModal(true);
    }
  };

  const submitQuote = async () => {
    if (!newQuote.trim()) return;

    await fetch(`http://localhost:3000/books/${id}/quotes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-User-Id": userId
      },
      body: JSON.stringify({ text: newQuote })
    });

    setNewQuote("");
    fetch(`http://localhost:3000/books/${id}/quotes`)
      .then(res => res.json())
      .then(setQuotes);
  };


  return (
    <div className="book-page">
      <div className="book-container">

        <div className="book-image-block">
          <img
            className="book-main-img"
            src={`http://localhost:3000/books/${book.id}/image`}
            alt={book.title}
          />
        </div>

        <div className="book-info-block">
          <h1>{book.title}</h1>
          <p className="book-author">{book.author}</p>

          <p className="book-genre"><b>Жанр:</b> {book.genre}</p>
          <p className="book-condition"><b>Состояние:</b> {book.condition === "USED" ? "Б/У" : "новая"}</p>

          <p className="book-price">
            <b>Цена:</b> {book.price}
            <img src={byn} alt="BYN" style={{ width: "12px", height: "12px", marginLeft: "4px" }} />
          </p>

          <p className="book-description">{book.description}</p>

          <div className="book-actions">
            {!isOwner && (
              <>
                <button
                    className="btn buy-btn"
                    onClick={() => {
                      if (!userId) return setShowAuthModal(true);
                      navigate(`/book/${id}/buy`);
                    }}
                  >
                    Купить
                  </button>

                  <button
                    className="btn exchange-btn"
                    onClick={() => {
                      if (!userId) return setShowAuthModal(true);
                      openExchangeModal();
                    }}
                  >
                    Обменять
              </button>

              </>
            )}

            {isOwner && (
              <p className="owner-note">Это ваша книга</p>
            )}
            {showAuthModal && (
              <div className="modal-overlay">
                <div className="modal-window">

                  <h2>Требуется авторизация</h2>
                  <p>Чтобы выполнить это действие, войдите в аккаунт или зарегистрируйтесь.</p>

                  <div className="modal-actions">
                    <button className="btn" onClick={() => navigate("/login")}>
                      Войти
                    </button>

                    <button className="btn back-btn" onClick={() => setShowAuthModal(false)}>
                      Закрыть
                    </button>
                  </div>

                </div>
              </div>
            )}


            <Link to="/" className="btn back-btn">Назад</Link>
          </div>
        </div>
      </div>

      <BookExtras
        quotes={quotes}
        reviews={reviews}
        newQuote={newQuote}
        newReview={newReview}
        setNewQuote={setNewQuote}
        setNewReview={setNewReview}
        submitQuote={submitQuote}
        userId={userId}
        showSuccessModal={showSuccessModal}
        showErrorModal={showErrorModal}
        setShowSuccessModal={setShowSuccessModal}
        setShowErrorModal={setShowErrorModal}
      />



      {showExchangeModal && (
        <div className="modal-overlay">
          <div className="modal-window">

            <h2>Выберите книгу для обмена</h2>

            <div className="modal-books-list">
              {Array.isArray(myBooks) && myBooks.length > 0 ? (
                myBooks.map(b => (
                  <div
                    key={b.id}
                    className={`modal-book-item ${selectedBook === b.id ? "selected" : ""}`}
                    onClick={() => setSelectedBook(b.id)}
                  >
                    <img src={`http://localhost:3000/books/${b.id}/image`} alt={b.title} />
                    <p>{b.title}</p>
                  </div>
                ))
              ) : (
                <p>У вас нет книг для обмена</p>
              )}
            </div>

            <div className="modal-actions">
              <button
                className="btn"
                disabled={!selectedBook}
                onClick={sendExchangeRequest}
              >
                Подтвердить обмен
              </button>
              <br />
              <button className="btn back-btn" onClick={() => setShowExchangeModal(false)}>
                Отмена
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
