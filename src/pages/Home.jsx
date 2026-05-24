import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllBooks } from "../api/books.js";
import BookCard from "../components/BookCard.jsx";
import BookFilters from "../components/BookFilters.jsx";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    getAllBooks().then(data => {
      const catalogBooks = data.filter(b => b.inCatalog === true);
      setBooks(catalogBooks);
      setFiltered(catalogBooks);
    });
  }, []);

  function handleFilter({ query, genre, condition, exchange, onlyMine }) {
    let result = [...books];

    if (query.trim() !== "") {
      const q = query.toLowerCase();
      result = result.filter(book =>
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q)
      );
    }

    if (genre !== "") {
      result = result.filter(book => book.genre === genre);
    }

    if (condition !== "") {
      result = result.filter(book => book.condition === condition);
    }

    if (exchange) {
      result = result.filter(book => book.exchangeAvailable === true);
    }

    if (onlyMine && userId) {
      result = result.filter(book => String(book.ownerId) === String(userId));
    }

    setFiltered(result);
  }

  return (
    <div className="home">
      <h1>Каталог книг</h1>

      <BookFilters onFilter={handleFilter} showMyBooks={!!userId} />

      <div className="books-grid">
        {filtered.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}
